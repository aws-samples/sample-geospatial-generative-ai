/**
 * Chatbot Component
 * 
 * This module provides a chat interface that integrates with a backend service
 * for natural language processing and map interactions. It handles message display,
 * user input, and map action execution based on chatbot responses.
 */

import {
  Button,
  Container,
  SpaceBetween,
  TextContent,
  Textarea,
  Spinner,
  Alert,
  Box,
  ExpandableSection,
  Link,
} from '@cloudscape-design/components'
import { useEffect, useState } from 'react'
import { client } from '../utils/API'
import Markdown from 'markdown-to-jsx'

import { useNavigate, useSearchParams } from 'react-router-dom'
import { digestMessage, digestThread } from '../utils/chatbot/parser'
import { mapActions } from '../utils/map/actions'
import * as subscriptions from '../modules/general/src/graphql/subscriptions'
import * as mutations from '../modules/general/src/graphql/mutations'
import { ChatMessage, DEMO, FROM } from '../modules/general/src/API'
import { Marker } from 'maplibre-gl'

/**
 * Component for rendering an individual chat message
 * 
 * This component displays a single message in the chat interface.
 * It handles special formatting for coordinates in the message text,
 * converting them into clickable links that can be used for map navigation.
 * 
 * @param {Object} props - Component properties
 * @param {ChatMessage} props.message - The message object to display
 * @param {string} props.threadMessages - The complete thread text
 * @param {string|null|undefined} props.answer - The processed answer text
 * @param {string|undefined} props.source - Source attribution for the message
 * @param {boolean} props.debug - Whether to show debug information
 * @returns {JSX.Element|null} The rendered message or null if debug is false
 */
const ChatMessageComponent = ({
  message,
  answer,
  source,
  debug,
}: {
  message: ChatMessage
  threadMessages: string
  answer: string | null | undefined
  source: string | undefined
  debug: boolean
}) => {
  // Regular expression to identify coordinates in the format (lat, lng)
  const coordRegex = /\(([-]?\d+\.\d+), ([-]?\d+\.\d+)\)/g
  answer = answer?.trim() || ''

  // Extract all coordinate matches for later processing
  const answerCoordinateMatches = answer?.matchAll(coordRegex)
  
  return (
    debug && (
      <Container variant="stacked">
        <TextContent>
          <div
            style={{
              textAlign: message.from === 'ASSISTANT' ? 'start' : 'end',
            }}
          >
            <b>{message.from}</b>
            <br></br>
            {answer ? (
              <Markdown>
                {answer
                  .split(coordRegex)
                  .map((m, i) => {
                    // Skip coordinate parts (every 3rd item in the split result)
                    if (i % 3 != 0) {
                      return // Non-coordinate part of the text
                    }
                    // Get the next coordinate match
                    const coord = answerCoordinateMatches?.next().value
                    // Convert coordinates to clickable links for map navigation
                    return coord
                      ? `${m} [${coord[0]}](#lat=${coord[1]}&lng=${coord[2]})`
                      : `${m}`
                  })
                  .join('')}
              </Markdown>
            ) : (
              <Spinner></Spinner>
            )}
            {source && (
              <>
                <hr></hr>
                <Box>
                  <p style={{ textAlign: 'end' }}>
                    <small>Source: {source}</small>
                  </p>
                </Box>
              </>
            )}
          </div>
        </TextContent>
      </Container>
    )
  )
}

/**
 * Component for rendering a complete message thread
 * 
 * This component displays a group of related messages as a thread,
 * including any scratchpad content and the final answer.
 * 
 * @param {Object} props - Component properties
 * @param {ChatMessage[]} props.messages - Array of messages in the thread
 * @returns {JSX.Element} The rendered thread component
 */
const ThreadMessageComponent = ({ messages }: { messages: ChatMessage[] }) => {
  // Combine all message payloads into a single string
  const threadMessages = messages.map((i) => i.payload).join('\n')
  
  // Process the thread to extract structured components
  const { scratchpad, answer, source } = digestThread(threadMessages)

  // Check URL parameters for debug mode
  const [searchParams] = useSearchParams()
  const debug = searchParams.get('debug')

  return (
    <>
      {/* Display scratchpad content if available */}
      {scratchpad && (
        <Container
          variant="stacked"
        >
          <TextContent>
            <ExpandableSection headerText={'Scratchpad'}>
              <Alert type="info">
                <Markdown>{scratchpad}</Markdown>
              </Alert>
            </ExpandableSection>
          </TextContent>
        </Container>
      )}
      
      {/* Display each individual message in the thread */}
      {messages.map((message) => (
        <ChatMessageComponent
          key={`${message.threadId}-${message.messageId}`}
          message={message}
          threadMessages={threadMessages}
          answer={message.payload}
          source={source}
          debug={!!debug}
        />
      ))}
      
      {/* Display the final answer */}
      <ChatMessageComponent
        answer={answer}
        message={messages[messages.length - 1]!!}
        threadMessages={threadMessages}
        debug={true}
        source={source}
      />
    </>
  )
}

/**
 * Calculate the next thread ID based on existing messages
 * 
 * This function finds the highest thread ID in the current messages
 * and returns the next available ID (highest + 1).
 * 
 * @param {ChatMessage[]} messages - Array of existing chat messages
 * @returns {number} The next available thread ID
 */
const nextThreadId = (messages: ChatMessage[]) => {
  // Find the message with the highest threadId and add 1
  return (
    messages.reduce((prev, current) => {
      return prev.threadId > current.threadId ? prev : current
    }).threadId + 1
  )
}

/**
 * Main Chatbot component
 * 
 * This component provides a chat interface that connects to a backend service
 * for natural language processing and map interactions. It manages message state,
 * handles user input, and executes map actions based on chatbot responses.
 * 
 * @param {Object} props - Component properties
 * @param {DEMO} props.BACKEND_DEMO - The demo type identifier for the backend
 * @param {maplibregl.Map} props.map - The MapLibre map instance to interact with
 * @returns {JSX.Element} The rendered chatbot interface
 */
export const Chatbot = ({
  BACKEND_DEMO,
  map,
}: {
  map: maplibregl.Map
  BACKEND_DEMO: DEMO
}) => {
  // State for managing loading status during message sending
  const [loading, setLoading] = useState(false)
  
  // State for the current user input text
  const [userInput, setUserInput] = useState('')
  
  // Unique session ID for the current chat session
  const [sessionId, _sessionIdSetter] = useState(new Date().toISOString())
  
  // State for tracking tool calls made by the chatbot
  const [_toolCalls, setToolCalls] = useState<
    {
      tool_name: string
      input: any
    }[]
  >([])
  
  // State for managing UI context related to map interactions
  const [promptUIContext, setPromptUIContext] = useState<{
    colorsUsed: string[]
    selectedMarker?: any
    markers: (() => Marker)[]
  }>({ colorsUsed: [], markers: [] })
  
  // Initial welcome message from the assistant
  const helloMessage: ChatMessage = {
    __typename: 'ChatMessage',
    payload: 'How can I help you?',
    from: FROM.ASSISTANT,
    demo: BACKEND_DEMO,
    sessionId,
    threadId: 0,
    messageId: 0,
    owner: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  
  // State for all messages in the chat
  const [messages, setMessages] = useState<ChatMessage[]>([helloMessage])
  
  // Sort messages by thread ID and message ID
  const sortedMessages = messages.sort((a, b) =>
    a.threadId != b.threadId
      ? a.threadId - b.threadId
      : a.messageId - b.messageId
  )

  // Hook for navigation (used for clearing the session)
  const navigate = useNavigate()

  // Set up subscription to new chat messages from the backend
  useEffect(() => {
    // Subscribe to new chat message events
    const messageListener = client
      .graphql({ query: subscriptions.onCreateChatMessage })
      .subscribe(({ data: { onCreateChatMessage: i } }) => {
        // Ignore messages from other sessions
        if (i.sessionId != sessionId) {
          return
        }
        
        // Add the new message to the state
        setMessages((oldMessages) => [...oldMessages, i as ChatMessage])
        setLoading(false)
        
        // Process the message to extract function calls
        const { cleanCalls } = digestMessage(
          i.payload || '',
          i.from || FROM.USER
        )
        
        // Define color options for different threads
        const colorOptions = [
          'red',
          'blue',
          'green',
          'pink',
          'gray',
          'orange',
          'yellow',
          'purple',
        ]
        
        // Assign a color to the thread based on its ID
        const threadColor =
          colorOptions[Math.floor((i.threadId - 1) / 2) % colorOptions.length]

        // Execute any map actions specified in the message
        for (const call of cleanCalls) {
          if (Object.keys(mapActions).includes(call.tool_name)) {
            const mapAction = mapActions[call.tool_name]
            map &&
              mapAction(map, call.input, promptUIContext, setPromptUIContext, {
                color: threadColor,
              })
          }
        }
        
        // Update tool calls state if any were found
        if (cleanCalls.length) {
          setToolCalls((calls) => [...calls, ...cleanCalls])
        }
      })
      
    // Clean up subscription when component unmounts
    return () => {
      messageListener.unsubscribe()
    }
  }, [map])


  // Reset messages when session ID changes
  useEffect(() => {
    setMessages([helloMessage])
    setLoading(false)
  }, [sessionId])
  
  // Group messages into threads based on thread ID
  const threads: ChatMessage[][] = []

  for (var i = 0; i < nextThreadId(sortedMessages); i++) {
    const threadId = i
    const threadMessages = sortedMessages.filter((i) => i.threadId == threadId)
    threads.push(threadMessages)
  }

  /**
   * Handle sending a new user message to the backend
   * 
   * This function creates a new chat message, including any selected marker context,
   * and sends it to the backend via GraphQL mutation.
   */
  const handleSendMessage = async () => {
    // Don't send empty messages
    if (!userInput) {
      return
    }
    
    // Set loading state while sending
    setLoading(true)
    
    // Create the new message object
    const newMessage = {
      demo: BACKEND_DEMO,
      messageId: 0,
      threadId: nextThreadId(sortedMessages),
      // Include selected marker context if available
      payload: `${
        promptUIContext.selectedMarker
          ? `For context, here is information from the UI: ${JSON.stringify({
              selectedMarker: promptUIContext.selectedMarker,
            })}\n`
          : ''
      }
      ${userInput}
      `,
      sessionId,
      from: FROM.USER,
    }
    
    // Send the message to the backend
    await client.graphql({
      query: mutations.createChatMessage,
      variables: {
        input: {
          ...newMessage,
          from: FROM.USER,
          demo: newMessage.demo as DEMO,
        },
      },
    })
    
    // Clear input and loading state
    setUserInput('')
    setLoading(false)
  }

  // Render the chatbot interface
  return (
    <Box
      padding={{
        bottom: 's',
      }}
    >
      {/* Instructions for the user */}
      <Box variant="p" margin={{ bottom: 's' }}>
        Please refer to the demo script by clicking the info button to the right
      </Box>
      
      {/* Main chat container */}
      <Container
        footer={
          <SpaceBetween size="s">
            {/* Text input for user messages */}
            <Textarea
              value={userInput}
              onChange={(e) => {
                setUserInput(e.detail.value)
              }}
              onKeyDown={(e) => {
                if (e.detail.key === 'Enter') {
                  handleSendMessage()
                }
              }}
            ></Textarea>
            
            {/* Send button */}
            <Button
              fullWidth
              iconAlign="right"
              iconName="caret-right-filled"
              onClick={() => {
                handleSendMessage()
              }}
            >
              Send
            </Button>
            
            {/* Clear map button */}
            <Box float="right">
              <Button
                onClick={() => {
                  mapActions['clear_map'](
                    map,
                    {},
                    promptUIContext,
                    setPromptUIContext,
                    { color: 'blue' }
                  )
                }}
              >
                Clear Map
              </Button>
            </Box>
            
            {/* Session information and reset link */}
            <Box>
              <b>Session: </b>
              {sessionId}
              <Box>
                <Link
                  onClick={async () => {
                    navigate(0)
                  }}
                >
                  Clear Session
                </Link>
              </Box>
            </Box>
          </SpaceBetween>
        }
      >
        {/* Message threads display */}
        <SpaceBetween size="s">
          {/* Render each thread */}
          {threads.map((t, idx) => (
            <ThreadMessageComponent key={`thread-${idx}$`} messages={t} />
          ))}
          
          {/* Show loading spinner when waiting for response */}
          {(loading ||
            sortedMessages[messages.length - 1]?.from === FROM.USER) && (
            <Container>
              <Spinner />
            </Container>
          )}
        </SpaceBetween>
      </Container>
    </Box>
  )
}

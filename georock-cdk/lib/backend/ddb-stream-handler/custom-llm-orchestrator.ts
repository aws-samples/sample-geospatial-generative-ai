import * as BedrockRuntime from '@aws-sdk/client-bedrock-runtime'

import { Sha256 } from '@aws-crypto/sha256-js'
import { defaultProvider } from '@aws-sdk/credential-provider-node'
import { SignatureV4 } from '@aws-sdk/signature-v4'
import { HttpRequest } from '@aws-sdk/protocol-http'
import { default as fetch, Request } from 'node-fetch'
import { Demos } from './demos'
import { toolMap } from './tools.specs'
import { Logger } from '@aws-lambda-powertools/logger'

// Enhanced logger with DEBUG level for more detailed information
const logger = new Logger({
  logLevel: 'DEBUG',
  serviceName: 'custom-llm-orchestrator',
})

const GRAPHQL_ENDPOINT = process.env.GRAPHQL_API_ENDPOINT
if (!GRAPHQL_ENDPOINT) {
  logger.error('GRAPHQL_API_ENDPOINT environment variable is not defined')
  throw new Error('GRAPHQL_ENDPOINT must be defined')
}
const AWS_REGION = process.env.AWS_REGION || 'us-east-1'
logger.debug(`Configuration: GRAPHQL_ENDPOINT=${GRAPHQL_ENDPOINT}, AWS_REGION=${AWS_REGION}`)

const callAppSync = async ({
  sessionId,
  createPayload,
}: {
  sessionId?: string
  createPayload?: {
    messageId: number
    sessionId: string
    threadId: number
    payload: string
    from: string
    demo: string
  }
}) => {
  logger.debug(`callAppSync called with sessionId=${sessionId}, createPayload=${createPayload ? JSON.stringify({
    messageId: createPayload.messageId,
    sessionId: createPayload.sessionId,
    threadId: createPayload.threadId,
    from: createPayload.from,
    demo: createPayload.demo,
    payload: createPayload.payload.substring(0, 50) + (createPayload.payload.length > 50 ? '...' : '')
  }) : 'undefined'}`)
  const endpoint = new URL(GRAPHQL_ENDPOINT)

  const signer = new SignatureV4({
    credentials: defaultProvider(),
    region: AWS_REGION,
    service: 'appsync',
    sha256: Sha256,
  })
  let query = ''
  if (sessionId) {
    logger.debug(`Querying messages for sessionId: ${sessionId}`)
    // trying to list messages for a session
    query = /* GraphQL */ `
  query MyQuery {
    listChatMessages(sessionId: "${sessionId}") {
      items {
        createdAt
        demo
        from
        owner
        messageId
        payload
        sessionId
        threadId
        updatedAt
      }
    }
  }
`
  } else if (createPayload) {
    // trying to create a message
    logger.debug(`Creating message for sessionId: ${createPayload.sessionId}, threadId: ${createPayload.threadId}, from: ${createPayload.from}`)
    query = /* GraphQL */ `
  mutation MyMutation {
    createChatMessage(input: {demo: ${createPayload.demo}, from: ${
      createPayload.from
    }, messageId: ${createPayload.messageId}, payload: ${JSON.stringify(
      createPayload.payload
    )}, sessionId: "${createPayload.sessionId}", threadId: ${
      createPayload.threadId
    }}) {
      createdAt
      demo
      from
      owner
      messageId
      payload
      sessionId
      threadId
      updatedAt
    }
  }
`
  }
  if (query) {
    logger.debug(`Sending GraphQL query: ${query}`)
    const requestToBeSigned = new HttpRequest({
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        host: endpoint.host,
      },
      hostname: endpoint.host,
      body: JSON.stringify({ query }),
      path: endpoint.pathname,
    })

    const signed = await signer.sign(requestToBeSigned)
    const request = new Request(GRAPHQL_ENDPOINT, signed)

    let statusCode = 200
    let body: any
    let response

    try {
      logger.debug('Sending request to AppSync')
      response = await fetch(request)
      body = await response.json()
      
      if (body && typeof body === 'object' && 'errors' in body) {
        statusCode = 400
        logger.error(`AppSync returned errors: ${JSON.stringify(body.errors)}`)
      } else {
        logger.debug('AppSync request successful')
      }
    } catch (error) {
      statusCode = 500
      logger.error(`Error calling AppSync: ${error instanceof Error ? error.message : String(error)}`)
      body = {
        errors: [
          {
            message: error instanceof Error ? error.message : String(error),
          },
        ],
      }
    }

    logger.info(`${statusCode} - ${JSON.stringify(body)}`)
    return body
  }
  logger.debug('No query to send, returning empty string')
  return ''
}

const bedrockClient = new BedrockRuntime.BedrockRuntimeClient()
export const callBedrock = async (
  sessionId: string,
  threadId: number,
  messageId: number,
  demo: string,
  recursive = false
) => {
  try {
    logger.info(`callBedrock called with sessionId=${sessionId}, threadId=${threadId}, messageId=${messageId}, demo=${demo}, recursive=${recursive}`)
    
    // return
    // const { tools } = toolsConfig
    const newThreadId = recursive ? threadId : threadId + 1
    const modelId = 'anthropic.claude-3-haiku-20240307-v1:0'
    
    logger.debug(`Using model: ${modelId}`)
    logger.debug(`Demo type: ${demo}`)
    
    if (!Demos[demo]) {
      logger.error(`Demo type "${demo}" not found in Demos configuration. Available demos: ${Object.keys(Demos).join(', ')}`)
      throw new Error(`Demo type "${demo}" not found`)
    }
    const systemPrompt = Demos[demo].systemPrompt
    logger.debug(`System prompt length: ${systemPrompt.length} characters`)
    
    if (messageId > 50) {
      logger.warn(`Message ID ${messageId} exceeds limit of 50, stopping processing`)
      return
    }

    logger.debug(`Retrieving message history for sessionId: ${sessionId}`)
    const history = (await callAppSync({ sessionId })) as {
      data: {
        listChatMessages: {
          items: {
            createdAt: string
            demo: string
            from: string
            owner: string | null
            messageId: number
            payload: string
            sessionId: string
            threadId: number
            updatedAt: string
          }[]
        }
      }
    }
    
    logger.debug(`Retrieved ${history.data?.listChatMessages?.items?.length || 0} messages from history`)

    const sessionHistory = history.data.listChatMessages.items
      .sort((a, b) =>
        a.threadId != b.threadId
          ? a.threadId - b.threadId
          : a.messageId - b.messageId
      )
      .map(i => ({
        role: i.from == 'ASSISTANT' ? 'assistant' : 'user',
        content: [{ type: 'text', text: i.payload }],
      }))
    
    logger.debug(`Formatted session history: ${JSON.stringify(sessionHistory.map(item => ({
      role: item.role,
      contentLength: item.content[0].text.length
    })))}`)

    const input: BedrockRuntime.InvokeModelCommandInput = {
      modelId,
      body: JSON.stringify({
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 4096,
        system: systemPrompt,
        stop_sequences: ['</function_call'],
        temperature: 0,
        messages: sessionHistory,
      }),
    }
    
    logger.debug(`Preparing to invoke Bedrock model: ${modelId}`)
    logger.debug(`Request parameters: max_tokens=4096, temperature=0, messages.length=${sessionHistory.length}`)
    
    const invokeCommand = new BedrockRuntime.InvokeModelCommand(input)
    
    const bedRes = await bedrockClient.send(invokeCommand)
    logger.info(`Bedrock call successful, received response of ${bedRes.body?.length || 0} bytes`)

    // Parse response
    let responseBody: any;
    try {
      responseBody = JSON.parse(Buffer.from(bedRes.body).toString());
      logger.debug(`Parsed Bedrock response: ${JSON.stringify({
        contentType: responseBody.content?.[0]?.type,
        contentLength: responseBody.content?.[0]?.text?.length || 0
      })}`);
    } catch (parseError) {
      logger.error(`Failed to parse Bedrock response: ${parseError instanceof Error ? parseError.message : String(parseError)}`);
      throw new Error(`Failed to parse Bedrock response: ${parseError instanceof Error ? parseError.message : String(parseError)}`);
    }
    
    let textRes: string = responseBody.content?.[0]?.text ?? '';
    logger.debug(`Response text length: ${textRes.length} characters`);
    
    if (textRes.includes('<function_calls>')) {
      logger.debug('Function calls detected in response, adding closing tag');
      textRes += '</function_calls>';
    }
    
    logger.debug('Sending response back to AppSync');
    const res = await callAppSync({
      createPayload: {
        demo,
        from: 'ASSISTANT',
        payload: textRes,
        messageId,
        sessionId,
        threadId: newThreadId,
      },
    })
    logger.info(`Response from AppSync: ${JSON.stringify(res)}`)
    const potential_calls = textRes.split('<function_calls>')
    if (potential_calls.length > 1) {
      logger.debug('Function calls found in response, processing them');
      const function_calls_unparsed = potential_calls[1]
        .replace('</function_calls>', '')
      
      logger.debug(`Unparsed function calls: ${function_calls_unparsed}`);
      
      try {
        const function_calls = JSON.parse(function_calls_unparsed)
        logger.debug(`Parsed ${function_calls.length} function calls`);
        
        const function_results = []
        for (const fn of function_calls) {
          const { input, tool_name, invocation_id } = fn
          logger.debug(`Processing function call: tool_name=${tool_name}, invocation_id=${invocation_id}`);
          
          if (Object.keys(toolMap).includes(fn.tool_name)) {
            logger.debug(`Tool ${tool_name} found in toolMap, executing`);
            try {
              const tool = toolMap[fn.tool_name]
              const result = tool(input);
              logger.debug(`Tool ${tool_name} executed successfully`);
              
              const toolResponse = {
                type: 'tool_result',
                invocation_id,
                tool_name,
                result
              }
              function_results.push(toolResponse)
            } catch (toolError) {
              logger.error(`Error executing tool ${tool_name}: ${toolError instanceof Error ? toolError.message : String(toolError)}`);
              const toolResponse = {
                type: 'tool_result',
                invocation_id,
                tool_name,
                result: `Error: ${toolError instanceof Error ? toolError.message : String(toolError)}`
              }
              function_results.push(toolResponse)
            }
          } else {
            logger.warn(`Tool ${tool_name} not found in toolMap`);
          }
        }
        
        logger.debug(`Sending ${function_results.length} function results back to AppSync`);
        const res = await callAppSync({
          createPayload: {
            demo,
            from: 'SYNC_TOOL',
            payload: `<function_results>${JSON.stringify(
              function_results
            )}</function_results>`,
            messageId: messageId + 1,
            sessionId,
            threadId: newThreadId,
          },
        })
        
        logger.debug(`Function results sent, recursively calling Bedrock for follow-up`);
        await callBedrock(sessionId, newThreadId, messageId + 2, demo, true)
      } catch (error) {
        logger.error(`Error processing function calls: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  } catch (error) {
    logger.error(`Error in callBedrock: ${error instanceof Error ? error.message : String(error)}`);
    throw error;
  }
}

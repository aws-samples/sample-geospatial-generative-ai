/**
 * Chatbot message parsing utilities
 * 
 * This module provides functions for parsing and processing chatbot messages,
 * extracting structured data from message threads, and cleaning up message content
 * by removing special tags and formatting the output for display.
 */

import { FROM } from '../../modules/general/src/API'

/**
 * Processes a complete chatbot thread to extract structured components
 * 
 * This function parses a chatbot thread string and extracts:
 * - Scratchpad content (working notes and intermediate calculations)
 * - Answer content (the final response)
 * - Source information (references or citations)
 * 
 * It also cleans up the extracted content by removing XML-like tags.
 * 
 * @param {string} thread - The complete thread text to process
 * @returns {Object} Object containing scratchpad, cleanCalls, answer, and source
 */
export const digestThread = (thread: string) => {
  // Extract scratchpad content using multiple regex patterns to handle different formats
  const scratchpad =
    thread.match(/<scratchpad>([\s\S]*?)<\/scratchpad>/)?.[1] ||
    thread.match(/<scratchpad>([\s\S]*?)<answer>/)?.[1] ||
    thread.match(/<scratchpad>([\s\S]*?)/)?.[1]
  
  // Initialize default clean calls object
  let cleanCalls = {
    tool_name: '',
    input: { radius: 0, latitude: 0, longitude: 0 },
  }

  // Extract answer and source content
  let answer = thread.match(/<answer>([\s\S]*?)<\/answer>/)?.[1] || thread
  const source = thread.match(/<source>([\s\S]*?)<\/source>/)?.[1]

  return {
    // Clean up scratchpad content by removing tags
    scratchpad: scratchpad
      ?.replace('<scratchpad>', '')
      .replace('</scratchpad>', '')
      .replace('<function_calls>', '')
      .replace('</function_calls>', '')
      .replace('<function_result>', '<br/><br/>')
      .replace('</function_result>', '')
      .replace('<source>', '')
      .replace('</source>', ''),

    cleanCalls,
    
    // Clean up answer content by removing tags
    answer: answer
      ?.replace('<scratchpad>', '')
      .replace('</scratchpad>', '')
      .replace('<function_calls>', '')
      .replace('</function_calls>', '')
      .replace('<function_result>', '<br/><br/>')
      .replace('</function_result>', '')
      .replace('<source>', '')
      .replace('</source>', ''),
    
    source,
  }
}

/**
 * Processes an individual chatbot message to extract function calls and clean content
 * 
 * This function parses a single message string to:
 * - Extract function calls embedded in the message
 * - Extract function results
 * - Clean up the message content by removing special tags
 * 
 * @param {string} message - The message text to process
 * @param {FROM} _from - The message source identifier (not currently used)
 * @returns {Object} Object containing cleaned message text and extracted function calls
 */
export const digestMessage = (message: string, _from: FROM) => {
  // Replace escaped newlines with actual newlines
  message = message.replace(/\\n/g, '\n')
  
  // Initialize array for extracted function calls
  let cleanCalls: {
    tool_name: string
    input: any
  }[] = []
  
  // Extract and parse function calls if present
  const functionCallsJSON = message.split('<function_calls>')?.[1]
  if (functionCallsJSON) {
    try {
      const callString = functionCallsJSON.replace('</function_calls>', '')
      const parseCleanCalls = JSON.parse(callString)
      for (var call of parseCleanCalls) {
        cleanCalls.push({
          tool_name: call.tool_name,
          input: call.input,
        })
      }
    } catch (e) {
      // Silent error handling for JSON parsing failures
    }
  }

  // Extract and parse function results if present
  const functionResultsJSON = message.split('<function_result>')?.[1]
  const cleanResults = []
  if (functionResultsJSON) {
    try {
      const parseCleanResult = JSON.parse(
        functionResultsJSON.replace('</function_result>', '')
      )
      for (var result of parseCleanResult) {
        cleanResults.push(JSON.stringify(result))
      }
      message = '<br/>' + JSON.stringify(cleanResults)
    } catch (e) {
      // Silent error handling for JSON parsing failures
    }
  }
  
  return {
    // Clean up message content by removing tags
    message: message
      ?.replace('<scratchpad>', '')
      .replace('</scratchpad>', '')
      .replace('<function_calls>', '')
      .replace('</function_calls>', '')
      .replace('<function_result>', '<br/><br/>')
      .replace('</function_result>', '')
      .replace('<source>', '')
      .replace('</source>', ''),
    cleanCalls,
  }
}


import type { DynamoDBStreamEvent, DynamoDBStreamHandler } from "aws-lambda";
import { Logger } from "@aws-lambda-powertools/logger";
import { callBedrock } from './custom-llm-orchestrator'

// Enhanced logger with DEBUG level for more detailed information
const logger = new Logger({
  logLevel: "DEBUG",
  serviceName: "dynamodb-stream-handler",
});

export const handler: DynamoDBStreamHandler = async (event: DynamoDBStreamEvent) => {
  try {
    // Log the entire event for debugging purposes
    logger.debug(`Received event: ${JSON.stringify(event)}`);
    logger.info(`Processing ${event.Records.length} records`);
    
    for (const record of event.Records) {
      try {
        logger.info(`Processing record: ${record.eventID}`);
        logger.info(`Event Type: ${record.eventName}`);
        logger.debug(`Event Source: ${record.eventSource}`);
        logger.debug(`Event Version: ${record.eventVersion}`);
        logger.debug(`DynamoDB: ${JSON.stringify(record.dynamodb)}`);

        if (record.eventName === "INSERT") {
          // business logic to process new records
          logger.info(`New Image: ${JSON.stringify(record.dynamodb?.NewImage)}`);
          
          const newImage = record.dynamodb?.NewImage;
          if (!newImage) {
            logger.warn(`No NewImage found in record: ${record.eventID}`);
            continue;
          }
          
          try {
            const from = newImage['from']?.["S"];
            const payload = newImage["payload"]?.["S"];
            const demo = newImage["demo"]?.["S"] || 'SWAT';
            const threadId = parseInt(newImage["threadId"]?.["N"] || '0');
            const sessionId = newImage["sessionId"]?.["S"] || '';
            const messageId = parseInt(newImage["messageId"]?.["N"] || '0');
            
            logger.debug(`Extracted data: from=${from}, demo=${demo}, threadId=${threadId}, sessionId=${sessionId}, messageId=${messageId}, payload=${payload?.substring(0, 100)}${(payload && payload.length > 100 ? '...' : '')}`);

            if (!from) {
              logger.warn(`Missing 'from' field in record: ${record.eventID}`);
              continue;
            }

            if (!sessionId) {
              logger.warn(`Missing 'sessionId' field in record: ${record.eventID}`);
              continue;
            }

            if (from === 'USER') {
              logger.info(`Processing USER message for session: ${sessionId}, thread: ${threadId}, demo: ${demo}`);
              await callBedrock(sessionId, threadId, 0, demo);
              logger.info(`Successfully processed Bedrock call for session: ${sessionId}`);
            } else {
              logger.debug(`Skipping non-USER message from: ${from}`);
            }
          } catch (extractError) {
            logger.error(`Error extracting data from record: ${record.eventID} - ${extractError instanceof Error ? extractError.message : String(extractError)}`);
            continue;
          }
        } else {
          logger.debug(`Skipping non-INSERT event: ${record.eventName}`);
        }
      } catch (recordError) {
        logger.error(`Error processing record: ${record.eventID} - ${recordError instanceof Error ? recordError.message : String(recordError)}`);
        // Continue processing other records even if one fails
      }
    }
    
    logger.info(`Successfully processed ${event.Records.length} records.`);

    return {
      batchItemFailures: [],
    };
  } catch (error) {
    logger.error(`Error in DynamoDB Stream handler: ${error instanceof Error ? error.message : String(error)}`);
    // Return empty batch item failures to avoid retrying the entire batch
    return {
      batchItemFailures: [],
    };
  }
};

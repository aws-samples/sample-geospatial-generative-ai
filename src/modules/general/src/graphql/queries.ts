/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedQuery<InputType, OutputType> = string & {
  __generatedQueryInput: InputType;
  __generatedQueryOutput: OutputType;
};

export const getChatMessage = /* GraphQL */ `query GetChatMessage($sessionId: ID!, $threadId: Int!, $messageId: Int!) {
  getChatMessage(
    sessionId: $sessionId
    threadId: $threadId
    messageId: $messageId
  ) {
    sessionId
    threadId
    messageId
    from
    payload
    demo
    createdAt
    updatedAt
    owner
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetChatMessageQueryVariables,
  APITypes.GetChatMessageQuery
>;
export const listChatMessages = /* GraphQL */ `query ListChatMessages(
  $sessionId: ID
  $threadIdMessageId: ModelChatMessagePrimaryCompositeKeyConditionInput
  $filter: ModelChatMessageFilterInput
  $limit: Int
  $nextToken: String
  $sortDirection: ModelSortDirection
) {
  listChatMessages(
    sessionId: $sessionId
    threadIdMessageId: $threadIdMessageId
    filter: $filter
    limit: $limit
    nextToken: $nextToken
    sortDirection: $sortDirection
  ) {
    items {
      sessionId
      threadId
      messageId
      from
      payload
      demo
      createdAt
      updatedAt
      owner
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListChatMessagesQueryVariables,
  APITypes.ListChatMessagesQuery
>;

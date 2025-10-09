/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedMutation<InputType, OutputType> = string & {
  __generatedMutationInput: InputType;
  __generatedMutationOutput: OutputType;
};

export const createChatMessage = /* GraphQL */ `mutation CreateChatMessage(
  $input: CreateChatMessageInput!
  $condition: ModelChatMessageConditionInput
) {
  createChatMessage(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateChatMessageMutationVariables,
  APITypes.CreateChatMessageMutation
>;
export const updateChatMessage = /* GraphQL */ `mutation UpdateChatMessage(
  $input: UpdateChatMessageInput!
  $condition: ModelChatMessageConditionInput
) {
  updateChatMessage(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateChatMessageMutationVariables,
  APITypes.UpdateChatMessageMutation
>;
export const deleteChatMessage = /* GraphQL */ `mutation DeleteChatMessage(
  $input: DeleteChatMessageInput!
  $condition: ModelChatMessageConditionInput
) {
  deleteChatMessage(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteChatMessageMutationVariables,
  APITypes.DeleteChatMessageMutation
>;

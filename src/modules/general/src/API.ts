/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.

export type CreateChatMessageInput = {
  sessionId: string
  threadId: number
  messageId: number
  from?: FROM | null
  payload?: string | null
  demo?: DEMO | null
}

export enum FROM {
  USER = 'USER',
  ASSISTANT = 'ASSISTANT',
  ASYNC_TOOL = 'ASYNC_TOOL',
  SYNC_TOOL = 'SYNC_TOOL',
}

export enum DEMO {
  SWAT = 'SWAT',
  URBAN_PLANNING = 'URBAN_PLANNING',
  FIRE_RESPONSE = 'FIRE_RESPONSE',
  DROUGHT_RESEARCH = 'DROUGHT_RESEARCH',
  NATURAL_RESOURCES = 'NATURAL_RESOURCES',
}

export type ModelChatMessageConditionInput = {
  from?: ModelFROMInput | null
  payload?: ModelStringInput | null
  demo?: ModelDEMOInput | null
  and?: Array<ModelChatMessageConditionInput | null> | null
  or?: Array<ModelChatMessageConditionInput | null> | null
  not?: ModelChatMessageConditionInput | null
  createdAt?: ModelStringInput | null
  updatedAt?: ModelStringInput | null
  owner?: ModelStringInput | null
}

export type ModelFROMInput = {
  eq?: FROM | null
  ne?: FROM | null
}

export type ModelStringInput = {
  ne?: string | null
  eq?: string | null
  le?: string | null
  lt?: string | null
  ge?: string | null
  gt?: string | null
  contains?: string | null
  notContains?: string | null
  between?: Array<string | null> | null
  beginsWith?: string | null
  attributeExists?: boolean | null
  attributeType?: ModelAttributeTypes | null
  size?: ModelSizeInput | null
}

export enum ModelAttributeTypes {
  binary = 'binary',
  binarySet = 'binarySet',
  bool = 'bool',
  list = 'list',
  map = 'map',
  number = 'number',
  numberSet = 'numberSet',
  string = 'string',
  stringSet = 'stringSet',
  _null = '_null',
}

export type ModelSizeInput = {
  ne?: number | null
  eq?: number | null
  le?: number | null
  lt?: number | null
  ge?: number | null
  gt?: number | null
  between?: Array<number | null> | null
}

export type ModelDEMOInput = {
  eq?: DEMO | null
  ne?: DEMO | null
}

export type ChatMessage = {
  __typename: 'ChatMessage'
  sessionId: string
  threadId: number
  messageId: number
  from?: FROM | null
  payload?: string | null
  demo?: DEMO | null
  createdAt: string
  updatedAt: string
  owner?: string | null
}

export type UpdateChatMessageInput = {
  sessionId: string
  threadId: number
  messageId: number
  from?: FROM | null
  payload?: string | null
  demo?: DEMO | null
}

export type DeleteChatMessageInput = {
  sessionId: string
  threadId: number
  messageId: number
}

export type ModelChatMessagePrimaryCompositeKeyConditionInput = {
  eq?: ModelChatMessagePrimaryCompositeKeyInput | null
  le?: ModelChatMessagePrimaryCompositeKeyInput | null
  lt?: ModelChatMessagePrimaryCompositeKeyInput | null
  ge?: ModelChatMessagePrimaryCompositeKeyInput | null
  gt?: ModelChatMessagePrimaryCompositeKeyInput | null
  between?: Array<ModelChatMessagePrimaryCompositeKeyInput | null> | null
  beginsWith?: ModelChatMessagePrimaryCompositeKeyInput | null
}

export type ModelChatMessagePrimaryCompositeKeyInput = {
  threadId?: number | null
  messageId?: number | null
}

export type ModelChatMessageFilterInput = {
  sessionId?: ModelIDInput | null
  threadId?: ModelIntInput | null
  messageId?: ModelIntInput | null
  from?: ModelFROMInput | null
  payload?: ModelStringInput | null
  demo?: ModelDEMOInput | null
  id?: ModelIDInput | null
  createdAt?: ModelStringInput | null
  updatedAt?: ModelStringInput | null
  and?: Array<ModelChatMessageFilterInput | null> | null
  or?: Array<ModelChatMessageFilterInput | null> | null
  not?: ModelChatMessageFilterInput | null
  owner?: ModelStringInput | null
}

export type ModelIDInput = {
  ne?: string | null
  eq?: string | null
  le?: string | null
  lt?: string | null
  ge?: string | null
  gt?: string | null
  contains?: string | null
  notContains?: string | null
  between?: Array<string | null> | null
  beginsWith?: string | null
  attributeExists?: boolean | null
  attributeType?: ModelAttributeTypes | null
  size?: ModelSizeInput | null
}

export type ModelIntInput = {
  ne?: number | null
  eq?: number | null
  le?: number | null
  lt?: number | null
  ge?: number | null
  gt?: number | null
  between?: Array<number | null> | null
  attributeExists?: boolean | null
  attributeType?: ModelAttributeTypes | null
}

export enum ModelSortDirection {
  ASC = 'ASC',
  DESC = 'DESC',
}

export type ModelChatMessageConnection = {
  __typename: 'ModelChatMessageConnection'
  items: Array<ChatMessage | null>
  nextToken?: string | null
}

export type ModelSubscriptionChatMessageFilterInput = {
  sessionId?: ModelSubscriptionIDInput | null
  threadId?: ModelSubscriptionIntInput | null
  messageId?: ModelSubscriptionIntInput | null
  from?: ModelSubscriptionStringInput | null
  payload?: ModelSubscriptionStringInput | null
  demo?: ModelSubscriptionStringInput | null
  id?: ModelSubscriptionIDInput | null
  createdAt?: ModelSubscriptionStringInput | null
  updatedAt?: ModelSubscriptionStringInput | null
  and?: Array<ModelSubscriptionChatMessageFilterInput | null> | null
  or?: Array<ModelSubscriptionChatMessageFilterInput | null> | null
  owner?: ModelStringInput | null
}

export type ModelSubscriptionIDInput = {
  ne?: string | null
  eq?: string | null
  le?: string | null
  lt?: string | null
  ge?: string | null
  gt?: string | null
  contains?: string | null
  notContains?: string | null
  between?: Array<string | null> | null
  beginsWith?: string | null
  in?: Array<string | null> | null
  notIn?: Array<string | null> | null
}

export type ModelSubscriptionIntInput = {
  ne?: number | null
  eq?: number | null
  le?: number | null
  lt?: number | null
  ge?: number | null
  gt?: number | null
  between?: Array<number | null> | null
  in?: Array<number | null> | null
  notIn?: Array<number | null> | null
}

export type ModelSubscriptionStringInput = {
  ne?: string | null
  eq?: string | null
  le?: string | null
  lt?: string | null
  ge?: string | null
  gt?: string | null
  contains?: string | null
  notContains?: string | null
  between?: Array<string | null> | null
  beginsWith?: string | null
  in?: Array<string | null> | null
  notIn?: Array<string | null> | null
}

export type CreateChatMessageMutationVariables = {
  input: CreateChatMessageInput
  condition?: ModelChatMessageConditionInput | null
}

export type CreateChatMessageMutation = {
  createChatMessage?: {
    __typename: 'ChatMessage'
    sessionId: string
    threadId: number
    messageId: number
    from?: FROM | null
    payload?: string | null
    demo?: DEMO | null
    createdAt: string
    updatedAt: string
    owner?: string | null
  } | null
}

export type UpdateChatMessageMutationVariables = {
  input: UpdateChatMessageInput
  condition?: ModelChatMessageConditionInput | null
}

export type UpdateChatMessageMutation = {
  updateChatMessage?: {
    __typename: 'ChatMessage'
    sessionId: string
    threadId: number
    messageId: number
    from?: FROM | null
    payload?: string | null
    demo?: DEMO | null
    createdAt: string
    updatedAt: string
    owner?: string | null
  } | null
}

export type DeleteChatMessageMutationVariables = {
  input: DeleteChatMessageInput
  condition?: ModelChatMessageConditionInput | null
}

export type DeleteChatMessageMutation = {
  deleteChatMessage?: {
    __typename: 'ChatMessage'
    sessionId: string
    threadId: number
    messageId: number
    from?: FROM | null
    payload?: string | null
    demo?: DEMO | null
    createdAt: string
    updatedAt: string
    owner?: string | null
  } | null
}

export type GetChatMessageQueryVariables = {
  sessionId: string
  threadId: number
  messageId: number
}

export type GetChatMessageQuery = {
  getChatMessage?: {
    __typename: 'ChatMessage'
    sessionId: string
    threadId: number
    messageId: number
    from?: FROM | null
    payload?: string | null
    demo?: DEMO | null
    createdAt: string
    updatedAt: string
    owner?: string | null
  } | null
}

export type ListChatMessagesQueryVariables = {
  sessionId?: string | null
  threadIdMessageId?: ModelChatMessagePrimaryCompositeKeyConditionInput | null
  filter?: ModelChatMessageFilterInput | null
  limit?: number | null
  nextToken?: string | null
  sortDirection?: ModelSortDirection | null
}

export type ListChatMessagesQuery = {
  listChatMessages?: {
    __typename: 'ModelChatMessageConnection'
    items: Array<{
      __typename: 'ChatMessage'
      sessionId: string
      threadId: number
      messageId: number
      from?: FROM | null
      payload?: string | null
      demo?: DEMO | null
      createdAt: string
      updatedAt: string
      owner?: string | null
    } | null>
    nextToken?: string | null
  } | null
}

export type OnCreateChatMessageSubscriptionVariables = {
  filter?: ModelSubscriptionChatMessageFilterInput | null
  owner?: string | null
}

export type OnCreateChatMessageSubscription = {
  onCreateChatMessage?: {
    __typename: 'ChatMessage'
    sessionId: string
    threadId: number
    messageId: number
    from?: FROM | null
    payload?: string | null
    demo?: DEMO | null
    createdAt: string
    updatedAt: string
    owner?: string | null
  } | null
}

export type OnUpdateChatMessageSubscriptionVariables = {
  filter?: ModelSubscriptionChatMessageFilterInput | null
  owner?: string | null
}

export type OnUpdateChatMessageSubscription = {
  onUpdateChatMessage?: {
    __typename: 'ChatMessage'
    sessionId: string
    threadId: number
    messageId: number
    from?: FROM | null
    payload?: string | null
    demo?: DEMO | null
    createdAt: string
    updatedAt: string
    owner?: string | null
  } | null
}

export type OnDeleteChatMessageSubscriptionVariables = {
  filter?: ModelSubscriptionChatMessageFilterInput | null
  owner?: string | null
}

export type OnDeleteChatMessageSubscription = {
  onDeleteChatMessage?: {
    __typename: 'ChatMessage'
    sessionId: string
    threadId: number
    messageId: number
    from?: FROM | null
    payload?: string | null
    demo?: DEMO | null
    createdAt: string
    updatedAt: string
    owner?: string | null
  } | null
}

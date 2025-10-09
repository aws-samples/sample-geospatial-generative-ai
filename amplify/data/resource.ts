import { type ClientSchema, a } from "@aws-amplify/backend";
import { BackendDemos, MessageFrom } from '../../georock-cdk/lib/backend/georock-api-stack'

const BACKEND_DEMOS_SCHEMA = a.enum(BackendDemos)

const MESSAGE_FROM_SCHEMA = a.enum(MessageFrom)

const schema = a.schema({
  ChatMessage: a
    .model({
      sessionId: a.string().required(),
      threadId: a.integer().required(),
      messageId: a.integer().default(1).required(),
      demo: BACKEND_DEMOS_SCHEMA,
      from: MESSAGE_FROM_SCHEMA,
      payload: a.string().required(),
    }).identifier(["sessionId", "threadId", "messageId"])
});

export type Schema = ClientSchema<typeof schema>;

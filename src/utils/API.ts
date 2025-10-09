import { generateClient } from 'aws-amplify/data'
import * as queries from '../modules/general/src/graphql/queries'

export const client = generateClient({ authMode: 'userPool' })

export const fetchMessages = async (sessionId: string) => {
  const { data: chatMessages, errors } = await client.graphql({
    query: queries.listChatMessages,
    variables: { sessionId },
  })
  return { chatMessages, errors }
}

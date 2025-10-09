import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'
import { AmplifyData, AmplifyDataDefinition } from '@aws-amplify/data-construct'
import { ITable, StreamViewType } from 'aws-cdk-lib/aws-dynamodb'
import { UserPool } from 'aws-cdk-lib/aws-cognito'
import { IGraphqlApi } from 'aws-cdk-lib/aws-appsync'

interface APIStackProps extends cdk.StackProps {
  userPool: UserPool
}

export const MessageFrom = ['USER', 'ASSISTANT', 'ASYNC_TOOL', 'SYNC_TOOL']

export enum DEMO {
  SWAT = 'SWAT',
  URBAN_PLANNING = 'URBAN_PLANNING',
  FIRE_RESPONSE = 'FIRE_RESPONSE',
  DROUGHT_RESEARCH = 'DROUGHT_RESEARCH',
  DETECTION_ENFORCEMENT = 'DETECTION_ENFORCEMENT',
  NATURAL_RESOURCES = 'NATURAL_RESOURCES',
}
export const BackendDemos = [
  DEMO.SWAT,
  DEMO.URBAN_PLANNING,
  DEMO.FIRE_RESPONSE,
  DEMO.DROUGHT_RESEARCH,
  DEMO.DETECTION_ENFORCEMENT,
  DEMO.NATURAL_RESOURCES,
]
console.log(Object.keys(DEMO))

export class GeorockAPIStack extends cdk.Stack {
  public readonly messageTable: ITable
  public readonly graphqlUrl: string
  public readonly graphqlApi: IGraphqlApi
  constructor(scope: Construct, id: string, props: APIStackProps) {
    super(scope, id, props)
    // console.log(schema.transform().schema)

    const amplifyAPI = new AmplifyData(this, 'GeoIntBotAPI', {
      definition: AmplifyDataDefinition.fromString(`
      enum DEMO {
        ${BackendDemos.join('\n')}
      }

      enum FROM {
        ${MessageFrom.join('\n')}
      }

      type ChatMessage @model @auth(rules: [{allow: owner}, {allow: private}]) {
        sessionId: ID! @primaryKey(sortKeyFields: ["threadId", "messageId"])
        threadId: Int!
        messageId: Int!
        from: FROM
        payload: String
        demo: DEMO
      }
      `),
      authorizationModes: {
        userPoolConfig: {
          userPool: props.userPool,
        },
        iamConfig: {
          enableIamAuthorizationMode: true,
        },
        defaultAuthorizationMode: 'AMAZON_COGNITO_USER_POOLS',
      },
      // functionNameMap: {},
    })
    const messageITable = amplifyAPI.resources.tables['ChatMessage']
    this.messageTable = messageITable

    Object.values(amplifyAPI.resources.cfnResources.cfnTables).forEach(
      table => {
        table.streamSpecification = { streamViewType: StreamViewType.NEW_IMAGE }
      }
    )
    this.graphqlUrl = amplifyAPI.graphqlUrl

    this.graphqlApi = amplifyAPI.resources.graphqlApi
    new cdk.CfnOutput(this, 'AWS_APPSYNC_API_ENDPOINT', {
      value: this.graphqlUrl,
    })
  }
}

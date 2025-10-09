import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'
import { Runtime, StartingPosition } from 'aws-cdk-lib/aws-lambda'
import * as path from 'path'
import { Effect, PolicyStatement } from 'aws-cdk-lib/aws-iam'
import { ITable } from 'aws-cdk-lib/aws-dynamodb'
import { DynamoEventSource, SqsDlq } from 'aws-cdk-lib/aws-lambda-event-sources'
import { Queue } from 'aws-cdk-lib/aws-sqs'

import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs'
import { IGraphqlApi } from 'aws-cdk-lib/aws-appsync'

interface EDAStackProps extends cdk.StackProps {
  messageTable: ITable
  graphqlUrl: string
  graphqlApi: IGraphqlApi
}

export class GeorockEDAStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: EDAStackProps) {
    super(scope, id, props)

    const ddbStreamHandler = new NodejsFunction(this, 'TableStreamHandler', {
      entry: path.join(__dirname, 'ddb-stream-handler/index.ts'),
      runtime: Runtime.NODEJS_LATEST,
      handler: 'handler',
      bundling: {
        externalModules: [
          'aws-sdk',
          '@aws-sdk',
          '@aws-sdk/signature-v4',
          '@aws-sdk/protocol-http',
        ],
        minify: false,
      },
      timeout: cdk.Duration.minutes(5),
      deadLetterQueueEnabled: true,
    })

    ddbStreamHandler.addToRolePolicy(
      new PolicyStatement({
        actions: [
          'bedrock:InvokeModel',
          'bedrock:InvokeModelWithResponseStream',
        ],
        effect: Effect.ALLOW,
        resources: ['*'],
      })
    )
    const { messageTable, graphqlUrl, graphqlApi } = props
    graphqlApi.grantQuery(ddbStreamHandler)
    graphqlApi.grantMutation(ddbStreamHandler)
    ddbStreamHandler.addEnvironment('GRAPHQL_API_ENDPOINT', graphqlUrl)

    const dlq = new Queue(this, 'failed-messages', {
      enforceSSL: true,
    })

    messageTable.grantStreamRead(ddbStreamHandler)
    ddbStreamHandler.addEventSource(
      new DynamoEventSource(messageTable, {
        startingPosition: StartingPosition.LATEST,
        onFailure: new SqsDlq(dlq),
        retryAttempts: 2,
      })
    )

    new cdk.CfnOutput(this, 'Next Steps', {
      value: 'ensure you enable access to the Claude3 models',
    })
  }
}

#!/usr/bin/env node
import 'source-map-support/register'
import * as cdk from 'aws-cdk-lib'

import { GeorockAPIStack } from '../lib/backend/georock-api-stack'
import { GeorockAuthStack } from '../lib/backend/georock-auth-stack'
import { GeorockEDAStack } from '../lib/backend/georock-eda-stack'
import { GeorockFrontendSourceStack } from '../lib/hosting/source-stack'
import { GeorockDeploymentStack } from '../lib/hosting/deployment-stack'

const app = new cdk.App()

const isProd = false
const environment = isProd ? 'PROD' : 'DEV'

const { userPool } = new GeorockAuthStack(
  app,
  `GeorockAuthStack-${environment}`,
  {
    production: isProd,
    terminationProtection: isProd,
    env: {},
  }
)

const { graphqlUrl, messageTable, graphqlApi } = new GeorockAPIStack(
  app,
  `GeorockApiStack-${environment}`,
  {
    // repositoryName: 'georock',
    userPool,
    terminationProtection: isProd,
  }
)

new GeorockEDAStack(app, `GeorockEDAStack-${environment}`, {
  messageTable,
  graphqlApi,
  graphqlUrl,
  terminationProtection: isProd,
})

if (isProd) {
  // FRONTEND AND HOSTING
  const repositoryName = `georock-${environment.toLowerCase()}`

  const {
    amplifyRole,
    deploymentEnvSecret,
    repo,
  } = new GeorockFrontendSourceStack(
    app,
    `GeorockFrontendSourceStack-${environment}`,
    {
      repositoryName,
      terminationProtection: isProd,
    }
  )

  new GeorockDeploymentStack(
    app,
    `GeorockFrontendDeploymentStack-${environment}`,
    {
      amplifyRole,
      deploymentEnvSecret,
      repo,
      terminationProtection: isProd,
    }
  )
}

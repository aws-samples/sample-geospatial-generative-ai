import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'

import { HostedZone, PublicHostedZone, NsRecord } from 'aws-cdk-lib/aws-route53'
import { IRepository, Repository } from 'aws-cdk-lib/aws-codecommit'

import { CfnApp, CfnBranch } from 'aws-cdk-lib/aws-amplify'
import { Role } from 'aws-cdk-lib/aws-iam'
import { Secret } from 'aws-cdk-lib/aws-secretsmanager'

export interface DeploymentStackProps extends cdk.StackProps {
  repo: Repository
  deploymentEnvSecret: Secret
  amplifyRole: Role
}
export class GeorockDeploymentStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: DeploymentStackProps) {
    super(scope, id, props)
    const { repo, deploymentEnvSecret, amplifyRole } = props

    deploymentEnvSecret.grantRead(amplifyRole)

    const app = new CfnApp(this, 'App', {
      name: `${repo.repositoryName}-frontend`,
      repository: repo.repositoryCloneUrlHttp,
      iamServiceRole: amplifyRole.roleArn,
    })

    new CfnBranch(this, 'Branch', {
      appId: app.attrAppId,
      branchName: 'main',

      environmentVariables: [
        {
          name: 'ENV_SECRET_ID',
          value: deploymentEnvSecret.secretName,
        },
      ],
    })

    new cdk.CfnOutput(this, 'Redirect Next Step', {
      value: `configure all redirects in amplify app ${app.attrAppId} to index.html - https://docs.aws.amazon.com/amplify/latest/userguide/redirects.html#redirects-for-single-page-web-apps-spa`,
    })
  }
}

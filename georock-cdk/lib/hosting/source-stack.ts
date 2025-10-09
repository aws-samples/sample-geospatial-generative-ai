import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'
import { Repository } from 'aws-cdk-lib/aws-codecommit'
import {
  Effect,
  ManagedPolicy,
  PolicyStatement,
  Role,
  ServicePrincipal,
} from 'aws-cdk-lib/aws-iam'
import { Secret } from 'aws-cdk-lib/aws-secretsmanager'

interface HostingStackProps extends cdk.StackProps {
  repositoryName: string
}

export class GeorockFrontendSourceStack extends cdk.Stack {
  public readonly amplifyRole: Role
  public readonly repo: Repository
  public readonly deploymentEnvSecret: Secret
  constructor(scope: Construct, id: string, props: HostingStackProps) {
    super(scope, id, props)
    const { repositoryName } = props
    this.repo = new Repository(this, 'CCRepo', {
      repositoryName,
    })

    const deploymentEnvSecret = new Secret(this, 'DeploymentEnv', {})

    const amplifyRole = new Role(this, 'AmplifyServiceRole', {
      assumedBy: new ServicePrincipal('amplify.amazonaws.com'),
    })

    amplifyRole.addManagedPolicy(
      ManagedPolicy.fromAwsManagedPolicyName('AdministratorAccess-Amplify')
    )

    amplifyRole.addToPrincipalPolicy(
      new PolicyStatement({
        actions: ['appsync:Get*', 'appsync:List*', 'appsync:Describe*'],
        effect: Effect.ALLOW,
        resources: ['*'],
      })
    )

    // Add Amazon Location Service permissions
    amplifyRole.addToPrincipalPolicy(
      new PolicyStatement({
        actions: [
          'geo:*',
          'location:*'
        ],
        effect: Effect.ALLOW,
        resources: ['*'],
      })
    )

    deploymentEnvSecret.grantRead(amplifyRole)

    new cdk.CfnOutput(this, 'EnvSecretID', {
      value: deploymentEnvSecret.secretName,
    })
    new cdk.CfnOutput(this, 'UpdateSecretCommand', {
      value: `aws secretsmanager put-secret-value --secret-id ${deploymentEnvSecret.secretName} --secret-string file://<...>`,
    })
    this.amplifyRole = amplifyRole
    this.deploymentEnvSecret = deploymentEnvSecret
  }
}

import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'
import {
  FederatedPrincipal,
  ManagedPolicy,
  PolicyDocument,
  PolicyStatement,
  Role,
  ServicePrincipal,
} from 'aws-cdk-lib/aws-iam'
import {
  CfnIdentityPool,
  CfnIdentityPoolRoleAttachment,
  OAuthScope,
  ProviderAttribute,
  UserPool,
  UserPoolClient,
  UserPoolClientIdentityProvider,
  UserPoolIdentityProviderOidc,
} from 'aws-cdk-lib/aws-cognito'
import { Secret } from 'aws-cdk-lib/aws-secretsmanager'
import * as location from 'aws-cdk-lib/aws-location'
import { CfnApp } from 'aws-cdk-lib/aws-pinpoint'
import { Policy } from 'aws-cdk-lib/aws-iam'

interface AuthStackProps extends cdk.StackProps {
  production: boolean
}

export class GeorockAuthStack extends cdk.Stack {
  public readonly userPool: UserPool
  constructor(scope: Construct, id: string, props: AuthStackProps) {
    super(scope, id, props)
    
    
    // Create an API Key for Amazon Location Service
    const locationApiKey = new location.CfnAPIKey(this, 'GeorockLocationApiKey', {
      keyName: 'georock-location-api-key',
      description: 'API Key for Amazon Location Service Maps',
      noExpiry: true,
      forceUpdate: true,
      restrictions: {
        allowActions: [
          'geo-maps:*',
          'geo-places:*'

        ],
        allowResources: [
          `arn:aws:geo-maps:${this.region}::provider/default`
        ]
      }
    })
    
    // Set retention policy to retain the API key on stack deletion
    locationApiKey.applyRemovalPolicy(cdk.RemovalPolicy.RETAIN)

    // Create the User Pool with a name found in the Config Mapping without sign up enabled
    const userPool = new UserPool(this, 'GeorockUserPool', {
      selfSignUpEnabled: false,
      userVerification: {},
    })

    let userPoolClient: UserPoolClient
    let pinpoint: CfnApp | undefined

      userPoolClient = new UserPoolClient(this, 'ConsoleClient', {
        userPool: userPool,
        supportedIdentityProviders: [UserPoolClientIdentityProvider.COGNITO],
      })
      pinpoint = undefined
    const identityPool = new CfnIdentityPool(this, 'IdentityPool', {
      allowUnauthenticatedIdentities: false,
      cognitoIdentityProviders: [
        {
          clientId: userPoolClient.userPoolClientId,
          providerName: `cognito-idp.${this.region}.amazonaws.com/${userPool.userPoolId}`,

          serverSideTokenCheck: false,
        },
      ],
    })

    const authRole = new Role(this, 'AuthRole', {
      assumedBy: new FederatedPrincipal(
        'cognito-identity.amazonaws.com',
        {
          StringEquals: {
            'cognito-identity.amazonaws.com:aud': identityPool.attrId,
          },
          'ForAnyValue:StringLike': {
            'cognito-identity.amazonaws.com:amr': 'authenticated',
          },
        },
        'sts:AssumeRoleWithWebIdentity'
      ),
      inlinePolicies: {
        mapPolicy: new PolicyDocument({
          statements: [
            new PolicyStatement({
              actions: [
                'geo-maps:*',
                'geo-places:*',
              ],
              resources:[`arn:aws:geo-maps:${this.region}::provider/default`
              ],
            }),
          ],
        }),
      },
    })

    const identityPoolRoleAttachment = new CfnIdentityPoolRoleAttachment(
      this,
      'IdentityPoolRoleAttachment',
      {
        identityPoolId: identityPool.attrId,
        roleMappings: {
          UserPoolWebClientRoleMapping: {
            ambiguousRoleResolution: 'AuthenticatedRole',
            type: 'Token',
            identityProvider: `cognito-idp.${this.region}.amazonaws.com/${userPool.userPoolId}:${userPoolClient.userPoolClientId}`,
          },
        },
        roles: {
          authenticated: authRole.roleArn,
        },
      }
    )

    // create a Pinpoint app

    new cdk.CfnOutput(this, 'USER_POOL_ID', {
      value: userPool.userPoolId,
      exportName: 'USER-POOL-ID',
    })
    new cdk.CfnOutput(this, 'USER_POOL_CLIENT_ID', {
      value: userPoolClient.userPoolClientId,
      exportName: 'USER-POOL-CLIENT-ID',
    })
    new cdk.CfnOutput(this, 'IDENTITY_POOL_ID', {
      value: identityPool.attrId,
      exportName: 'IDENTITY-POOL-ID',
    })

    new cdk.CfnOutput(this, 'AWS_REGION', {
      value: this.region,
      exportName: 'AWS-REGION',
    })
    
    console.log(Object.keys(locationApiKey));
    this.userPool = userPool
  }
}

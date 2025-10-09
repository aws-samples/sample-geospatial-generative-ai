# Georock - Geospatial Generative AI Demos

## Overview

Georock is a collection of geospatial generative AI demonstrations that showcase the integration of Amazon Bedrock  with Amazon Location Service to solve real-world geospatial challenges. The application provides interactive demos across multiple domains including urban planning, fire response, drought research, natural resource management, and law enforcement.
## Table of Contents 

1. [Overview](#overview)
2. [Features](#features)
2. [Architecture](#reference-architecture)
3. [Cost Guidance](cost-guidance)
4. [Getting Started](#getting-started)
5. [Contributing]
6. [Acknowledgements](#acknowledgments)
7. [License](#acknowledgments)
8. [Security]


## Features

- **Interactive Map Visualizations**: Leverages MapLibre with Amazon Location Service for high-quality map rendering
- **AI-Powered Geospatial Analysis**: Uses Amazon Bedrock to interpret and respond to natural language geospatial queries
- **Domain-Specific Demos**:
  - **Urban Planning**: Analyze zoning regulations, property boundaries, and development opportunities
  - **Fire Response**: Assist emergency services with fire incident management
  - **Drought Research**: Analyze drought patterns and water resource management
  - **Natural Resources**: Support natural resource exploration and management
  - **SWAT Response**: Aid tactical response planning and coordination

## Architecture

![Architecture](src/assets/diagrams/location-service.png)

### Frontend
- React application with TypeScript
- MapLibre for map rendering
- AWS Amplify for authentication and API integration

### Backend
- **Authentication**: Amazon Cognito for user management
- **API Layer**: AWS AppSync GraphQL API
- **Database**: Amazon DynamoDB for message storage
- **AI Processing**: Amazon Bedrock (Claude 3 Haiku model)
- **Geospatial Services**: Amazon Location Service for maps and places
- **Event Processing**: AWS Lambda for processing DynamoDB streams
- **Infrastructure**: AWS CDK for infrastructure as code

### Data Flow
1. User submits a geospatial query through the UI
2. Query is stored in DynamoDB via AppSync GraphQL API
3. DynamoDB stream triggers Lambda function
4. Claude processes the query with domain-specific context and tools
5. Results are stored back in DynamoDB and displayed to the user
6. Lambda orchestrates the request to Amazon Bedrock
7. Data is returned via AppSync GraphQL API

### Model Information

This solution uses the **Claude 3 Haiku** model (`anthropic.claude-3-haiku-20240307-v1:0`) from Amazon Bedrock. The model is hardcoded in the `custom-llm-orchestrator.ts` file.

To use a different model:
1. Modify the `modelId` variable in `georock-cdk/lib/backend/ddb-stream-handler/custom-llm-orchestrator.ts`
2. Ensure your AWS account has access to the selected model in Amazon Bedrock
3. Update the prompt format if needed (different models may require different prompt structures)

## Cost Guidance

This solution uses several AWS services that may incur costs. Below is a breakdown of the key services and cost considerations:

### Key Cost Drivers

1. **Amazon Bedrock**
   - Claude model invocations are billed per 1K input/output tokens
   - Costs vary by model (Claude 3 Haiku is more cost-effective than Sonnet or Opus)
   - Estimated cost: $0.50 per complex geospatial query depending on token usage
   - Available Claude models and their pricing:
      - Claude 3 Haiku: $0.00025/1K input tokens, $0.00125/1K output tokens
      - Claude 3 Sonnet: $0.003/1K input tokens, $0.015/1K output tokens
      - Claude 3 Opus: $0.015/1K input tokens, $0.075/1K output tokens
2. **Amazon Location Service**
   - Map rendering: $0.50 per 1,000 map tiles loaded
   - Places API: $0.50 per 1,000 requests
   - Free tier: 50,000 map tiles and 50,000 Places API requests per month
3. **AWS AppSync/GraphQL**
   - $4.00 per million query and data modification operations
   - $0.08 per GB of data transferred (first 10GB free)
4. **Amazon DynamoDB**
   - On-demand capacity: Pay per read/write request
   - Provisioned capacity: Pay for reserved capacity regardless of usage
   - Storage: $0.25 per GB per month

#### Example Cost Calculation

**Scenario**: A user asks about urban planning zones in a specific city with map visualization

For a typical geospatial query using Claude 3 Haiku:

**Input tokens**: 2,000 tokens (user query + system prompt + context)
- Cost: 2,000 × $0.00025/1K = $0.0005

**Output tokens**: 1,500 tokens (detailed response with zone descriptions)
- Cost: 1,500 × $0.00125/1K = $0.001875

**Map tiles**: 20 tiles loaded for visualization
- Cost: 20 × $0.50/1,000 = $0.01

**Total cost per query**: $0.0005 + $0.001875 + $0.01 = $0.012375 (about 1.2¢)

For 1,000 similar queries per month: $12.38

If using Claude 3 Sonnet instead, the same query would cost:
- Input: 2,000 × $0.003/1K = $0.006
- Output: 1,500 × $0.015/1K = $0.0225
- Maps: $0.01
- Total: $0.0385 per query (about 3.9¢)

### Other Services (Lower Cost Impact)

- **AWS Lambda**: $0.20 per million requests + compute time ($0.0000166667 per GB-second)
- **Amazon Cognito**: $0.0055 per MAU (monthly active user)
- **AWS Amplify Hosting**: $0.01 per build minute + storage ($0.023 per GB per month)
- **Amazon SQS**: $0.40 per million requests (used only for DLQ)
- **AWS Secrets Manager**: $0.40 per secret per month
- **AWS CodeCommit**: Free for up to 5 active users per month

### Cost Optimization Tips

1. **Bedrock Usage**
   - Use the most cost-effective model for your use case (Haiku for simpler queries)
   - Optimize prompts to reduce token usage
   - Implement caching for common queries

2. **DynamoDB Optimization**
   - Use on-demand capacity for unpredictable workloads
   - Use provisioned capacity with auto-scaling for predictable workloads
   - Enable TTL for temporary data to reduce storage costs

3. **Lambda Optimization**
   - Optimize memory settings to balance cost and performance
   - Minimize cold starts by using provisioned concurrency for critical functions

4. **Development Environment**
   - Use the AWS Free Tier when possible during development
   - Clean up resources when not in use
   - Consider using AWS CloudShell for CLI operations to avoid EC2 costs

### Estimated Monthly Cost

> **Note**: These estimates assume moderate usage patterns. Actual costs will vary based on traffic, query complexity, and specific implementation details. Use the [AWS Pricing Calculator](https://calculator.aws) for more precise estimates.

- **Development/Testing**: $50-$100/month (low usage)
- **Production/Demo**: $200-$500/month (moderate usage)
- **High Traffic**: $500+/month (depends on scale and Bedrock usage)

## Getting Started

### Prerequisites
- AWS Account with access to Amazon Bedrock Claude models
- AWS CLI configured with appropriate credentials
- AWS CDK installed and bootstrapped in the target AWS account
- Node.js v20.0.0, Yarn, npm
> **Note**: Georock is designed to be deployed using a Mac/Linux system
### Deployment

1. Clone the Georock repo and open the folder
2. Run `yarn deploy` to build and deploy backend
3. Open the AWS Management Console, navigate to Amazon Location Service, copy the value of the `georock-location-api-key` and update `VITE_API_KEY` in the .env file with this value

4. Create a new user in Amazon Cognito User Pools in the AWS Management Console and create a new user
   Find <user_pool_id> from `cdk_outputs.json` or `.env` file

   ```
   aws cognito-idp admin-create-user --user-pool-id <user_pool_id> --username <user_name> --message-action SUPPRESS --temporary-password <temporary_password> --user-attributes Name=email,Value=<email_address> Name=email_verified,Value=True
   
   ```
5. run `yarn dev` to run the frontend code
6. Navigate to [https://localhost:5173/](https://localhost:5173/) in your browser and sign in

## Cleaning up

1. Open the `georock/georock-cdk` folder
2. Run `npx cdk destroy --all`
3. In the AWS Management Console, delete the Amazon Location Service `georock-location-api-key` and Cognito `GeorockUserPool` user pool

## Contributing

### Backend
- Navigate to `/georock-cdk/` to work on the CDK infrastructure
- Use `npx cdk deploy --all --watch --hotswap` for rapid development
- Create demo scripts in `georock-cdk/lib/backend/ddb-stream-handler/demos/`

### Frontend
- Create new demo components in `src/demos/<UseCase>/index.tsx`
- Add navigation links in `src/demos/index.tsx`

## License

This project is licensed under the MIT-0 license - see the LICENSE file for details.


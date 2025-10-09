#!/bin/bash

# Check if nvm is installed
if command -v nvm &> /dev/null; then
  echo "Using nvm to install and use Node.js 22.0.0..."
  nvm install 22.0.0
  nvm use 22.0.0
elif [ -s "$HOME/.nvm/nvm.sh" ]; then
  echo "Loading nvm..."
  . "$HOME/.nvm/nvm.sh"
  nvm install 22.0.0
  nvm use 22.0.0
else
  NODE_VERSION=$(node -v)
  echo "Current Node.js version: $NODE_VERSION"
  echo "Required Node.js version: 22.0.0"
  echo "Warning: nvm not found. Using system Node.js version."
  echo "If deployment fails, please install nvm and Node.js 22.0.0:"
  echo "  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash"
  echo "  source ~/.nvm/nvm.sh"
  echo "  nvm install 22.0.0"
  echo "  nvm use 22.0.0"
fi

# Continue with deployment
yarn
cd ./georock-cdk && npm i
npx cdk bootstrap
npx cdk deploy --all --require-approval never --outputs-file ../cdk_outputs.json
cd ..

# Read values from cdk_outputs.json
AUTH_STACK=$(jq -r '."GeorockAuthStack-DEV"' cdk_outputs.json)
API_STACK=$(jq -r '."GeorockApiStack-DEV"' cdk_outputs.json)

# Write each environment variable to the .env file
echo "VITE_FEDERATE=false" > .env
echo "VITE_AWSREGION=$(echo $AUTH_STACK | jq -r '.AWSREGION')" >> .env
echo "VITE_USERPOOLID=$(echo $AUTH_STACK | jq -r '.USERPOOLID')" >> .env
echo "VITE_USERPOOLCLIENTID=$(echo $AUTH_STACK | jq -r '.USERPOOLCLIENTID')" >> .env
echo "VITE_IDENTITYPOOLID=$(echo $AUTH_STACK | jq -r '.IDENTITYPOOLID')" >> .env
echo "VITE_AWSAPPSYNCAPIENDPOINT=$(echo $API_STACK | jq -r '.AWSAPPSYNCAPIENDPOINT')" >> .env
echo "VITE_MAPNAME=$(echo $AUTH_STACK | jq -r '.MAPNAME')" >> .env
echo "VITE_PINPOINTAPPID=$(echo $AUTH_STACK | jq -r '.PINPOINTAPPID')" >> .env
echo "AMAZON_FEDERATE_CLIENT_ID=$(echo $AUTH_STACK | jq -r '.USERPOOLCLIENTID')" >> .env
echo "GRAPHQL_API_ID=$(echo $API_STACK | jq -r '.awsAppsyncApiId')" >> .env
echo "AMAZON_FEDERATE_ISSUER_URL=https://idp.federate.amazon.com" >> .env
echo "VITE_API_KEY=<<ENTER YOUR AMAZON LOCATION SERVICE API KEY HERE>>" >> .env
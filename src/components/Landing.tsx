/**
 * Landing Page Component
 * 
 * This module provides the main landing page for the Georock application.
 * It includes an overview of the platform capabilities, a feature roadmap,
 * and a hero header section.
 */

// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import { useEffect } from 'react'

import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import BreadcrumbGroup from '@cloudscape-design/components/breadcrumb-group'

import ContentLayout from '@cloudscape-design/components/content-layout'

import Link from '@cloudscape-design/components/link'
import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Table from '@cloudscape-design/components/table'
import TextContent from '@cloudscape-design/components/text-content'
import { I18nProvider } from '@cloudscape-design/components/i18n'
import enMessages from '@cloudscape-design/components/i18n/messages/all.en.json'

import { Grid } from '@cloudscape-design/components'
import { useOutletContext } from 'react-router-dom'
import { AppOutletContext } from '../AppLayout'

/**
 * Services used section component
 * 
 * This component displays the AWS services used in the Georock platform.
 * 
 * @returns {JSX.Element} The rendered services used section
 */
function ServicesUsed() {
  return (
    <Box margin={{ top: 'm' }}>
      <section className="page-section" aria-label="Services used">
        <Header variant="h2">
          <span id="services-used">AWS Services Used</span>
        </Header>
        <SpaceBetween size="m">
          <div>
            <Box variant="p">
              Georock leverages multiple AWS services to deliver geospatial AI capabilities:
            </Box>
          </div>
          
          <div>
            <TextContent>
              <ul>
                <li>
                  <strong>Amazon Bedrock</strong> - Powers AI capabilities using Claude 3 Haiku model
                </li>
                <li>
                  <strong>Amazon Location Service</strong> - Provides maps, places API, and geocoding
                </li>
                <li>
                  <strong>AWS AppSync/GraphQL</strong> - Real-time data synchronization and API management
                </li>
                <li>
                  <strong>Amazon DynamoDB</strong> - NoSQL database for storing application data
                </li>
                <li>
                  <strong>Amazon Cognito</strong> - User authentication and authorization
                </li>
                <li>
                  <strong>AWS Lambda</strong> - Serverless compute for backend processing
                </li>
                <li>
                  <strong>AWS Secrets Manager</strong> - Secure storage of API keys and credentials
                </li>
              </ul>
            </TextContent>
          </div>
        </SpaceBetween>
      </section>
    </Box>
  )
}

/**
 * Cost guidance section component
 * 
 * This component displays cost information and optimization tips.
 * 
 * @returns {JSX.Element} The rendered cost guidance section
 */
function CostGuidance() {
  return (
    <Box margin={{ top: 'm' }}>
      <section className="page-section" aria-label="Cost guidance">
        <Header variant="h2">
          <span id="cost-guidance">Cost Guidance</span>
        </Header>
        <SpaceBetween size="m">
          <div>
            <Box variant="p">
              Understanding the cost structure helps optimize your usage:
            </Box>
          </div>
          
          <div>
            <Header variant="h3">Key Cost Drivers</Header>
            <TextContent>
              <ul>
                <li>
                  <strong>Amazon Bedrock</strong> - Typically the highest cost (~$0.50 per complex query)
                </li>
                <li>
                  <strong>Amazon Location Service</strong> - $0.50 per 1,000 map tiles (50K free tier)
                </li>
                <li>
                  <strong>AWS AppSync</strong> - $4.00 per million operations
                </li>
                <li>
                  <strong>Amazon DynamoDB</strong> - Pay per request or reserved capacity
                </li>
              </ul>
            </TextContent>
          </div>
          
          <div>
            <Header variant="h3">Estimated Monthly Costs</Header>
            <TextContent>
              <ul>
                <li>Development/Testing: $50-$100/month</li>
                <li>Production/Demo: $200-$500/month</li>
                <li>High Traffic: $500+/month</li>
              </ul>
            </TextContent>
            <Box variant="p" margin={{ top: 's' }}>
              Use the{' '}
              <Link external href="https://calculator.aws">
                AWS Pricing Calculator
              </Link>{' '}
              for precise estimates based on your usage patterns.
            </Box>
          </div>
        </SpaceBetween>
      </section>
    </Box>
  )
}

/**
 * Product overview section component
 * 
 * This component displays an overview of the Georock platform,
 * including its purpose and capabilities.
 * 
 * @returns {JSX.Element} The rendered product overview section
 */
function ProductOverview() {
  return (
    <Box margin={{ top: 'm' }}>
      <section className="page-section" aria-label="Platform overview">
        <Header variant="h2">
          <span id="platform-overview">Platform overview</span>
        </Header>
        <SpaceBetween size="m">
          {/* Platform description */}
          <div>
            <Box variant="p">
              A comprehensive collection of geospatial AI demos showcasing the power of
              Generative AI applied to location-based use cases and spatial analysis.
            </Box>
            <Box variant="p">
              Build and customize your own geospatial AI applications using our
              pre-built components, tools, and AWS service integrations.
            </Box>
          </div>

          {/* Platform capabilities list */}
          <div>
            <Header variant="h3">Platform Capabilities</Header>
            <TextContent>
              <ul>
                <li>
                  Chatbot
                  <ul>
                    <li>Provide a demo script of user prompts/inputs</li>
                    <li>Invoke tools and agents</li>
                    <li>Retrieval Augmented Generation</li>
                  </ul>
                </li>
                <li>
                  Tools and Agents
                  <ul>
                    <li>Control a frontend map</li>
                    <li>Emit a system event</li>
                    <li>
                      Connect to AWS Services (such as Amazon Location Services)
                    </li>
                    <li>
                      Connect to Custom Services (such as a weather model)
                    </li>
                  </ul>
                </li>
              </ul>
            </TextContent>
          </div>
        </SpaceBetween>
      </section>
    </Box>
  )
}

function HeroHeader() {
  // Get the setHeaderVariant function from the outlet context
  const { setHeaderVariant }: AppOutletContext = useOutletContext()
  
  // Set the header variant to high-contrast when the component mounts
  useEffect(() => {
    setHeaderVariant('high-contrast')
  }, [])
  
  return (
    <Box data-testid="hero-header" padding={{ top: 'xs', bottom: 'l' }}>
      <Grid
        gridDefinition={[
          { colspan: { default: 12, xs: 8, s: 9 } },
          { colspan: { default: 12, xs: 4, s: 3 } },
        ]}
      >
        <div>
          {/* Main heading */}
          <Box variant="h1">Geospatial AI Demo Portal</Box>
          
          {/* Subtitle */}
          <Box
            variant="p"
            color="text-body-secondary"
            margin={{ top: 'xxs', bottom: 's' }}
          >
            A catalog of Geospatial demos powered by Generative AI on AWS
          </Box>
        </div>
      </Grid>
    </Box>
  )
}

/**
 * Main landing page component
 * 
 * This component assembles the complete landing page, including the hero header,
 * product overview, and roadmap sections. It uses AWS Cloudscape Design components
 * for consistent styling and internationalization support.
 * 
 * @returns {JSX.Element} The rendered landing page
 */
function Landing() {
  return (
    <I18nProvider locale="en" messages={[enMessages]}>
      <ContentLayout
        breadcrumbs={
          <BreadcrumbGroup
            items={[{ href: '/', text: 'Georock' }]}
            expandAriaLabel="Show path"
            ariaLabel="Breadcrumbs"
          />
        }
        headerVariant="high-contrast"
        header={<HeroHeader />}
        defaultPadding={true}
        maxContentWidth={1040}
        disableOverlap={true}
      >
        <div className="product-page-content-grid">
          <main className="product-page-content">
            {/* Main content sections */}
            <ProductOverview />
            <ServicesUsed />
            <CostGuidance />
          </main>
        </div>
      </ContentLayout>
    </I18nProvider>
  )
}

export default Landing

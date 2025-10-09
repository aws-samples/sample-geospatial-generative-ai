// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import { useEffect } from 'react'

import Box from '@cloudscape-design/components/box'

import BreadcrumbGroup from '@cloudscape-design/components/breadcrumb-group'

import ContentLayout from '@cloudscape-design/components/content-layout'

import Link from '@cloudscape-design/components/link'
import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'

import { I18nProvider } from '@cloudscape-design/components/i18n'
import enMessages from '@cloudscape-design/components/i18n/messages/all.en.json'

import { useOutletContext } from 'react-router-dom'
import { AppOutletContext } from '../../AppLayout'
import LISADiagram from '../../assets/diagrams/LISA.png'

function ProductOverview() {
  return (
    <Box margin={{ top: 'm' }}>
      <section className="page-section" aria-label="Platform overview">
        <Header variant="h2">
          <span id="platform-overview">
            Generative AI hosted in the Amazon Dedicated Cloud (ADC)
          </span>
        </Header>
        <SpaceBetween size="m">
          <div>
            <Box variant="p">
              GenAI Inference does not need to be run in Amazon Bedrock. If your
              preferred model is not available in Bedrock or your region does
              not support Bedrock, you should refer to LISA
            </Box>
            <Box variant="p">
              LISA is an enabling service to easily deploy generative AI
              applications in AWS customer environments. As an Infrastructure as
              Code Solution, LISA allows customers to:
              <ul>
                <li>
                  host their own inference infrastructure within an AWS account
                </li>
                <li>
                  bring their own models to LISA for hosting and inference.
                </li>
                <li>
                  provide applications scalable, low latency access to
                  customers’ generative LLMs and embedding language models
                </li>
              </ul>
              Using LISA to support hosting and inference allows customers to
              focus on experimenting with LLMs and developing generative AI
              applications, such as the map control with geospatial context
              demos in <b>Georock</b>. LISA includes an example chatbot user
              interface that customers can use to experiment.
            </Box>
            <Box variant="p">
              Also included are retrieval augmented generation (RAG)
              integrations with Amazon OpenSearch and PGVector. This capability
              allows customers to bring specialized data to LISA for
              incorporation into the LLM responses without requiring the model
              to be retrained.
            </Box>
          </div>

          <div>
            <Header variant="h3">AI Application Architecture Diagram</Header>

            <img src={LISADiagram} width={'90%'} />
          </div>
        </SpaceBetween>
      </section>
    </Box>
  )
}

function Detail() {
  return (
    <section className="page-section" aria-label="detail">
      <Header variant="h2">
        <span id="detail">Additonal detail</span>
      </Header>
      <Box variant="p">
        For more information on how LISA works, please visit the{' '}
        <Link href="https://github.com/awslabs/LISA">LISA Repo on GitHub</Link>
      </Box>
    </section>
  )
}

function HeroHeader() {
  const { setHeaderVariant }: AppOutletContext = useOutletContext()
  useEffect(() => {
    setHeaderVariant('high-contrast')
  }, [])
  return (
    <Header>
      <Box variant="h1">
        LLM inference solution for Amazon Dedicated Cloud (LISA)
      </Box>
    </Header>
  )
}

function LISA() {
  return (
    <I18nProvider locale="en" messages={[enMessages]}>
      <ContentLayout
        breadcrumbs={
          <BreadcrumbGroup
            items={[
              { href: '/', text: 'Georock' },
              { href: '/LISA', text: 'LISA' },
            ]}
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
            <ProductOverview />
            <Detail />
          </main>
        </div>
      </ContentLayout>
    </I18nProvider>
  )
}

export default LISA

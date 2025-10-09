// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import { useEffect } from 'react'

import Box from '@cloudscape-design/components/box'

import BreadcrumbGroup from '@cloudscape-design/components/breadcrumb-group'

import ContentLayout from '@cloudscape-design/components/content-layout'

import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'

import { I18nProvider } from '@cloudscape-design/components/i18n'
import enMessages from '@cloudscape-design/components/i18n/messages/all.en.json'

import { useOutletContext } from 'react-router-dom'
import { AppOutletContext } from '../../AppLayout'

function ProductOverview() {
  return (
    <Box margin={{ top: 'm' }}>
      <section className="page-section" aria-label="Platform overview">
        <Header variant="h2">
          <span id="platform-overview">
            Emit events during your Generative AI workflow
          </span>
        </Header>
        <SpaceBetween size="m">
          <div>
            <Box variant="p">coming soon...</Box>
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
      <Box variant="p">Coming soon...</Box>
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
      <Box variant="h1">System control and automation</Box>
    </Header>
  )
}

function Control() {
  return (
    <I18nProvider locale="en" messages={[enMessages]}>
      <ContentLayout
        breadcrumbs={
          <BreadcrumbGroup
            items={[
              { href: '/', text: 'Georock' },
              { href: '/automation-trigger', text: 'System Control Agent' },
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

export default Control

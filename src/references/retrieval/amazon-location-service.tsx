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
import LocationServiceDiagram from '../../assets/diagrams/location-service.png'

function ProductOverview() {
  return (
    <Box margin={{ top: 'm' }}>
      <section className="page-section" aria-label="Platform overview">
        <Header variant="h2">
          <span id="platform-overview">
            Using Amazon Location Services as an agent
          </span>
        </Header>
        <SpaceBetween size="m">
          <div>
            <Box variant="p">
              Amazon Location Services can be used as a knowledge agent to:
              <ul>
                <li>Provide route calculations</li>
                <li>
                  Perform place lookups to convert text to a Geospatial Point
                  (inlcuding Latitude/Longitutde)
                </li>
                <li>
                  Perform reverse place lookups to convert Latitude/Longitude to
                  a place name
                </li>
                <li>
                  Get Tracking information of historical and current location of
                  devices
                </li>
              </ul>
            </Box>
          </div>
          <Box>
            <img width="90%" src={LocationServiceDiagram}></img>
          </Box>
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

function AmazonLocationService() {
  return (
    <I18nProvider locale="en" messages={[enMessages]}>
      <ContentLayout
        breadcrumbs={
          <BreadcrumbGroup
            items={[
              { href: '/', text: 'Georock' },
              { href: '/amazon-location-service', text: 'Location Agent' },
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

export default AmazonLocationService

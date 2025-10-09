import { useEffect, useState } from 'react'
import { initializeMap } from '../../components/Map'
import { Map } from 'maplibre-gl'
import { useLocation, useOutletContext } from 'react-router-dom'
import { AppOutletContext } from '../../AppLayout'

import { Chatbot } from '../../components/Chatbot'
import { Demos } from '../demos-data'
import { ExpandableSection } from '@cloudscape-design/components'
import Markdown from 'markdown-to-jsx'
import { DEMO } from '../../modules/general/src/API'

export const NaturalResources = () => {
  const { setSidePanel, setHelp } = useOutletContext<AppOutletContext>()
  const [map, setMap] = useState<Map>()

  useEffect(() => {
    initializeMap({ centerLng: -96.4667, centerLat: 55.4000, zoom: 3.5 }).then(m => {
      setMap(m)
    })
    setHelp({
      header: 'Sample Questions',
      children: (
        <>
          {Object.entries(Demos.NATURAL_RESOURCES.script).map(([section, questions]) => (
            <ExpandableSection headerText={section}>
              <Markdown
                children={questions.map(q => `- ${q}`).join('\n')}
              ></Markdown>
            </ExpandableSection>
          ))}
        </>
      ),
    })
  }, [])
  useEffect(() => {
    setSidePanel({
      header: 'Natural Resources',
      children: map && <Chatbot BACKEND_DEMO={DEMO.NATURAL_RESOURCES} map={map} />,
    })
  }, [map])

  const location = useLocation()
  useEffect(() => {
    const { lat, lng } = Object.fromEntries(
      location.hash
        .replace('#', '')
        .split('&')
        .map(i => i.split('='))
    )

    if (lng && lat) {
      map?.jumpTo({
        center: [lng, lat],
      })
    }
  }, [location])

  return (
    <>
      <div id="map" style={{ backgroundColor: 'green', height: '95%' }}></div>
    </>
  )
}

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

export const FireResponse = () => {
  const { setSidePanel, setHelp } = useOutletContext<AppOutletContext>()
  const [map, setMap] = useState<Map>()

  useEffect(() => {
    initializeMap({ centerLng: -120, centerLat: 40, zoom: 7 }).then(m => {
      setMap(m)
    })
    setHelp({
      header: 'Sample Questions',
      children: (
        <>
          {Object.entries(Demos.FIRE_RESPONSE.script).map(([section, questions]) => (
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
      header: 'Fire Response Assistant',
      children: map && <Chatbot BACKEND_DEMO={DEMO.FIRE_RESPONSE} map={map} />,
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

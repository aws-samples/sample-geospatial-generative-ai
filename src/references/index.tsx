import { SideNavigationProps } from '@cloudscape-design/components'

import LISA from './ADC/LISA'
import Control from './control/automation-trigger'
import AmazonLocationService from './retrieval/amazon-location-service'

export const CATEGORIES = {
  RETRIEVAL: 'Retrieval + Knowledge Agents',
  SYSTEM_CONTROL: 'System Control + Automation Agents',
  DATA_WORKFLOWS: 'Data Workflows',
  GOVCLOUD_ADC: 'GovCloud + ADC',
}
export const Categories = Object.values(CATEGORIES)

export const DocumentationIndex = [
  {
    name: 'LISA',
    path: '/lisa',
    navigationItem: {
      type: 'link',
      text: 'LISA inference layer',
      href: '/lisa',
    } as SideNavigationProps.Link,
    element: <LISA />,
    category: CATEGORIES.GOVCLOUD_ADC,
  },
  {
    name: 'Amazon Location Services',
    path: '/amazon-location-service',
    navigationItem: {
      type: 'link',
      text: 'Amazon Location Services Agent',
      href: '/amazon-location-service',
    } as SideNavigationProps.Link,
    element: <AmazonLocationService />,
    category: CATEGORIES.RETRIEVAL,
  },

  {
    name: 'Automation Trigger',
    path: '/automation-trigger',
    navigationItem: {
      type: 'link',
      text: 'Automation Trigger',
      href: '/automation-trigger',
    } as SideNavigationProps.Link,
    element: <Control />,
    category: CATEGORIES.SYSTEM_CONTROL,
  },

]

export const SectionItems: SideNavigationProps.Section[] = Categories.map(i => {
  return {
    type: 'section',
    text: i,
    defaultExpanded: false,

    items: DocumentationIndex.filter(j => j.category == i).map(
      j => j.navigationItem
    ) as SideNavigationProps.Item[],
  } as SideNavigationProps.Section
})

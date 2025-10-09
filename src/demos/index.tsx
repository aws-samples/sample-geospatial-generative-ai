import { SideNavigationProps } from '@cloudscape-design/components'
import { Swat } from './SWAT'
import { FireResponse } from './FIRE_RESPONSE'
import { DroughtResearch } from './DROUGHT_RESEARCH'
import { URBAN_PLANNING } from './URBAN_PLANNING'
import { NaturalResources } from './NATURAL_RESOURCES'

// No categories needed anymore

export const demos = [
  {
    name: 'Swat',
    path: '/swat-response-analyst',
    navigationItem: {
      type: 'link',
      text: 'SWAT Response Analyst',
      href: '/swat-response-analyst',
    } as SideNavigationProps.Link,
    element: <Swat />,
  },
  {
    name: 'urban planning',
    path: '/urban-planning',
    navigationItem: {
      type: 'link',
      text: 'Urban Planning',
      href: '/urban-planning',
    } as SideNavigationProps.Link,
    element: <URBAN_PLANNING />,
  },
  {
    name: 'Fire Response',
    path: '/fire-response',
    navigationItem: {
      type: 'link',
      text: 'Fire Response',
      href: '/fire-response',
    } as SideNavigationProps.Link,
    element: <FireResponse />,
  },

  {
    name: 'Drought Research',
    path: '/drought-research',
    navigationItem: {
      type: 'link',
      text: 'Drought Research',
      href: '/drought-research',
    } as SideNavigationProps.Link,
    element: <DroughtResearch />,
  },

  {
    name: 'Natural Resources',
    path: '/natural-resources',
    navigationItem: {
      type: 'link',
      text: 'Natural Resources',
      href: '/natural-resources',
    } as SideNavigationProps.Link,
    element: <NaturalResources />,
  },
]

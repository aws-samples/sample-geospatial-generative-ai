import { SwatSystemPrompt, SwatScript } from './swat'
import { FireResponseScript, FireResponseSystemPrompt } from './fire-response'
import { DroughtResearchScript, DroughtResearchSystemPrompt } from './drought-research'
import { UPScript, UPSystemPrompt } from './urban-planning'
import {
  NaturalResourcesScript,
  NaturalResourcesSystemPrompt,
} from './natural-resources'

interface Script {
  [scriptCollection: string]: string[]
}
interface DemoConfig {
  systemPrompt: string
  script: Script
}

export const Demos: {
  [demo: string]: DemoConfig
} = {
  SWAT: {
    systemPrompt: SwatSystemPrompt,
    script: SwatScript,
  },
  FIRE_RESPONSE: {
    systemPrompt: FireResponseSystemPrompt,
    script: FireResponseScript,
  },
  DROUGHT_RESEARCH: {
    systemPrompt: DroughtResearchSystemPrompt,
    script: DroughtResearchScript,
  },
  URBAN_PLANNING: {
    systemPrompt: UPSystemPrompt,
    script: UPScript,
  },
  NATURAL_RESOURCES: {
    systemPrompt: NaturalResourcesSystemPrompt,
    script: NaturalResourcesScript,
  },
}

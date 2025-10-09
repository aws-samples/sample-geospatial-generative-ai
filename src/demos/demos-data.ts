// Frontend version of the demos data
export const Demos: {
  [demo: string]: {
    systemPrompt: string;
    script: {
      [scriptCollection: string]: string[];
    };
  };
} = {
  SWAT: {
    systemPrompt: '',
    script: {
      'General Questions': [
        'What is the current situation?',
        'What resources are available?',
        'What is the threat level?',
        'How many hostages are there?',
        'What is the layout of the building?'
      ],
      'Tactical Questions': [
        'What are the entry points?',
        'Where are the hostages located?',
        'What weapons does the suspect have?',
        'Is there a negotiator on site?',
        'What is the evacuation plan?'
      ]
    }
  },
  FIRE_RESPONSE: {
    systemPrompt: '',
    script: {
      'Fire Assessment': [
        'What is the current fire status?',
        'What areas are affected by the fire?',
        'What is the fire intensity?',
        'How fast is the fire spreading?',
        'What is the weather forecast?'
      ],
      'Resource Management': [
        'What firefighting resources are available?',
        'Where are the nearest water sources?',
        'How many personnel are on site?',
        'What equipment is needed?',
        'Are there any aerial resources available?'
      ],
      'Evacuation Planning': [
        'What areas need to be evacuated?',
        'What are the evacuation routes?',
        'Where are the evacuation centers?',
        'How many people need to be evacuated?',
        'What is the timeline for evacuation?'
      ]
    }
  },
  DROUGHT_RESEARCH: {
    systemPrompt: '',
    script: {
      'Drought Assessment': [
        'What is the current drought status?',
        'Which areas are most affected?',
        'How long has the drought been ongoing?',
        'What is the drought intensity?',
        'What are the drought trends?'
      ],
      'Water Management': [
        'What are the current water reserves?',
        'What water conservation measures are in place?',
        'How is water being allocated?',
        'What are the water usage restrictions?',
        'What alternative water sources are available?'
      ],
      'Impact Analysis': [
        'How is the drought affecting agriculture?',
        'What is the economic impact of the drought?',
        'How is wildlife being affected?',
        'What is the impact on public water supply?',
        'What are the long-term environmental effects?'
      ]
    }
  },
  URBAN_PLANNING: {
    systemPrompt: '',
    script: {
      'Land Use': [
        'What is the current land use in this area?',
        'What zoning regulations apply?',
        'What are the development constraints?',
        'What is the proposed land use plan?',
        'How will this affect property values?'
      ],
      'Infrastructure': [
        'What is the current infrastructure capacity?',
        'What infrastructure improvements are needed?',
        'How will traffic patterns be affected?',
        'What utilities need to be upgraded?',
        'What is the timeline for infrastructure development?'
      ],
      'Community Impact': [
        'How will this development affect the community?',
        'What public amenities are included?',
        'How will this impact local schools?',
        'What is the affordable housing component?',
        'How will this affect local businesses?'
      ]
    }
  },
  NATURAL_RESOURCES: {
    systemPrompt: '',
    script: {
      'Resource Assessment': [
        'What natural resources are present?',
        'What is the condition of the resources?',
        'What is the resource quantity?',
        'What is the resource quality?',
        'What is the resource distribution?'
      ],
      'Conservation': [
        'What conservation measures are in place?',
        'What are the threats to the resources?',
        'What protection status applies?',
        'What restoration efforts are underway?',
        'What is the conservation priority?'
      ],
      'Management': [
        'Who manages these resources?',
        'What is the management plan?',
        'What are the management objectives?',
        'What monitoring is being conducted?',
        'What is the sustainable yield?'
      ]
    }
  },

};

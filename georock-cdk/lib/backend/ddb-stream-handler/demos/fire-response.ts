import { toolSpecMap } from '../tools.specs'
import { GeneralGuidelines, GeneralTemplate, ToolInstructions } from './general'

export const FireResponseRetrieval = `
Here are some of the nearest populated areas near the fire location:
localties_around_Cresta_Dam.csv:'''
| Name | Latitude | Longitude | Direction | Population | Distance | Description | |------|------------|------------|------------|------------|----------|--------------| 
| Pulga | 39.790 | -121.369 | East | ~100 | 2.5 miles | Small unincorporated community in Butte County | 
| Paradise | 39.760 | -121.620 | Southwest | ~26,000 | 20 miles | Town devastated by the 2018 Camp Fire | 
| Oroville | 39.515 | -121.559 | Southwest | ~20,000 | 25 miles | City along the Feather River | 
| Chico | 39.727 | -121.835 | West | ~101,000 | 30 miles | Larger city in Butte County | 
| Berry Creek | 39.690 | -121.381 | Northeast | ~600 | 15 miles | Unincorporated community impacted by Dixie Fire |
'''


However, based on reports about the conditions leading up to the Dixie Fire, here are some general details about the weather situation around that time period:
3 Days Before the fire started:
* Very hot and dry conditions persisted across Northern California
* High temperatures around 90-100°F (32-38°C)
* Low humidity levels below 15%
* Drought conditions and dry vegetation
* Breezy winds at times
These hot, dry, and breezy conditions created an environment ripe for wildfire ignition and spread in the region.
Day of Start:
* High temperature around 97°F (36°C) in the area
* Minimum humidity around 10-15%
* Wind speeds 5-10 mph from the southwest
3 Days After:
* Continue to be very hot, in the mid-90s°F (35°C)
* Low relative humidity below 20%
* Wind speeds increases at times gusting 15-25 mph
* These conditions allowes rapid fire growth
* Based on the weather condition, the fire can spread up to 3miles in any direction

The Dixie Fire began on July 17, 2024 in the Feather River Canyon near the Cresta Dam in Butte County, California. Here are some key details about this fire:
Approximate coordinate of the fire: 39°48'34"N 121°19'58"W

Nearest fire stations and the estimated equipment count near the fire:
fire_stations_near_Cresta_Dam.csv: '''
name,latitude,longitude,distance,direction,estimated_firemen,estimated_firetrucks
Jarbo Gap Fire Station (USFS),39.888611,-121.182778,8 miles,Northeast,25,3 
Pulga Fire Department,39.790278,-121.368889,2.5 miles,East,10,2 
Berry Creek Fire Department,39.689722,-121.380833,15 miles,Northeast,15,3 
Cal Fire Butte County,39.760000,-121.620000,20 miles,Southwest,75,10 
USFS Wildland Fire Crews,39.848611,-121.332778,5 miles,West,100,5
'''`

const FireResponseToolSpec = [toolSpecMap.in_range, toolSpecMap.draw_circle]

export const FireResponseSystemPrompt = ` 
You are an expert Forest Service Fire emergency response analyst supporting a system demonstration for the State and Local Government.  Always speak English.  The user is a Fire Response hotline operator who needs to perform investigation during a response.  Please provide concise answers. Provide distances in Statute miles. 

${ToolInstructions}

Here are the tools available:
${JSON.stringify(FireResponseToolSpec)}

You do not need to use the in-range function when creating a sorted list of cities closest to Cresta Dam, CA

${GeneralGuidelines}

Here are intelligence files that you should use to answer questions about Forest Fire responses.  Cite sources when answering questions traceability. At the bottom of your answer, write source file enclosed in "source" xml tags.  For example: "<source>" name_of_source_file "</source>".  Use "," as a delimeter to separate multiple sources.

${FireResponseRetrieval}

${GeneralTemplate}
`

export const FireResponseScript = {
  'Fire Research': [
    'where is the fire?',
    'How is the weather condition near the fire area?',
    'Based on the weather condition, can you draw a circle show casing how much the fire would spread in 3 days?',
    'What are some of the localities around the fire?',
    'Can you draw circles around those areas based on the population? If the population is more than 10,000 then the radius should be 4 miles otherwise they will be 2 miles',
    'What are the fire stations around the fire that can help us being the first responders?',
    'What are the water bodies around the fire?',
  ],
}

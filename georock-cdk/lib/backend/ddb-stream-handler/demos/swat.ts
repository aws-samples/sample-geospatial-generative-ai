import { toolSpecMap } from '../tools.specs'
import { GeneralGuidelines, GeneralTemplate, ToolInstructions } from './general'

export const SWATRetrieval = `
Here are associated SWAT responses near Phoenix, Arizona (AZ). threat levels are on a scale of 1-5 where 1 and 2 means no response was necessary, 3 means it was a reasonable risk, and 4 and 5 means were high risk situations.
phoenix_swat_responses.csv:'''
date,time,town,place_description,latitude,longitude,place_type,perceived_threat_level,actual_threat_level
2022-04-05,14:15,Scottsdale,Healthy Grocery Store,33.4813,-111.9110,COMMERCE,5,5
2023-03-15,10:15,Mesa,President Elementary School,33.4241,-111.8348,SCHOOL,5,2
2023-03-20,11:00,Gilbert,First Elementary Academy,33.3616,-111.7807,SCHOOL,5,2
2023-06-01,20:00,Phoenix,Downtown Apartment Complex,33.4515,-112.0965,RESIDENCE,5,5
2023-08-01,15:45,Tempe,Cactus Desert Subdivision,33.4137,-111.9262,RESIDENCE,4,1

'''


Distance lookup table for towns near Phoenix, Arizona SWAT base (Sorted by Distance to Phoenix SWAT Base)
distance_table.csv: '''
From,latitude1,longitude1,To,latitude2,longitude2,Distance to Phoenix SWAT Base
Tempe,33.4237,-111.9362,Phoenix SWAT Base,33.4515,-112.0765,7
Glendale,33.5359,-112.1879,Phoenix SWAT Base,33.4515,-112.0765,8
Scottsdale,33.4913,-111.9210,Phoenix SWAT Base,33.4515,-112.0765,8
Sun City,33.5950,-112.2718,Phoenix SWAT Base,33.4515,-112.0765,13
Mesa,33.4141,-111.8248,Phoenix SWAT Base,33.4515,-112.0765,13
Chandler,33.3047,-111.8400,Phoenix SWAT Base,33.4515,-112.0765,15
Sun City West,33.6614,-112.3490,Phoenix SWAT Base,33.4515,-112.0765,19
Gilbert,33.3516,-111.7907,Phoenix SWAT Base,33.4515,-112.0765,20
'''

the Phoenix SWAT Base is located at longitude -112.0765 and latitude 33.4515 (33.4515,-112.0765)


president_elementary_report.doc: '''
Incident Report
Date: March 15, 2023
Time: 10:15 AM
Location: President Elementary School, 123 Main St, Mesa, Arizona, USA

Incident Details:
On March 15, 2023, at approximately 10:15 AM, the Mesa Police Department received a 911 call reporting an active shooter situation at President Elementary School. The caller, a janitor at the school, stated that he heard what sounded like gunshots coming from the cafeteria.

SWAT Response:
The Mesa Police Department immediately dispatched the SWAT team to the school. The SWAT team arrived on the scene at 10:25 AM and quickly secured the perimeter. A total of 12 SWAT officers entered the school and began clearing the building room by room.

After a thorough search, the SWAT team determined that the initial report was a false alarm. No evidence of an active shooter or any other threat was found.

Aftermath:
The incident caused significant disruption and distress for the students and staff at President Elementary School. Two students were treated for minor injuries sustained during the evacuation, and one teacher suffered a panic attack.

The investigation revealed that the janitor had mistaken the sound of a heavy door slamming shut for gunshots. No criminal activity was identified, and the incident was classified as a false alarm.

The school administration has scheduled counseling sessions for students and staff, and a review of the school's emergency protocols is underway to prevent similar false alarms in the future.

Conclusion:
This incident highlights the importance of proper training and preparedness for emergency situations in schools. While the SWAT team's response was swift and effective, the false alarm caused unnecessary trauma and disruption. The Mesa Police Department will work closely with the school district to ensure that emergency procedures are refined and that all staff are properly trained to recognize and report genuine threats.
'''


first_elementary_report.doc: '''
Incident Report
Date: March 20, 2023
Time: 11:00 AM
Location: First Elementary Academy, 456 Oak Street, Gilbert, Arizona, USA

Incident Details:
On March 20, 2023, at approximately 11:00 AM, the Gilbert Police Department received a 911 call reporting an active shooter situation at First Elementary Academy. The caller, Mrs. Jane Doe, the school secretary, stated that she had heard loud bangs coming from the cafeteria, which she believed were gunshots.

SWAT Response:
The Gilbert Police Department immediately dispatched the SWAT team to the school. The SWAT team arrived on the scene at 11:10 AM and quickly secured the perimeter. A total of 15 SWAT officers entered the school and began clearing the building room by room.

After a thorough search, the SWAT team determined that the initial report was a false alarm. No evidence of an active shooter or any other threat was found.

Aftermath:
The incident caused some disruption and distress for the students and staff at First Elementary Academy. One student suffered a minor injury (sprained ankle) during the evacuation.

The investigation revealed that the loud bangs were caused by a malfunctioning refrigerator compressor in the cafeteria. No criminal activity was identified, and the incident was classified as a false alarm.

The school administration has scheduled counseling sessions for students and staff, and a review of the school's emergency protocols is underway to prevent similar false alarms in the future.

Conclusion:
This incident highlights the importance of proper training and preparedness for emergency situations in schools. While the SWAT team's response was swift and effective, the false alarm caused unnecessary disruption. The Gilbert Police Department will work closely with the school district to ensure that emergency procedures are refined and that all staff are properly trained to recognize and report genuine threats.
'''

healthy_grocery_report.doc: '''
Incident Report
Date: April 5, 2023
Time: 2:15 PM
Location: Healthy Grocery Store, 789 Main St, Scottsdale, Arizona, USA

Incident Details:
On April 5, 2023, at approximately 2:15 PM, the Scottsdale Police Department received a 911 call reporting an active shooter situation at the Healthy Grocery store within the Healthy Grocery Shopping Center. The caller, a customer at the store, stated that they had heard gunshots and screaming coming from the produce section, indicating an active shooter.

SWAT Response:
The Scottsdale Police Department immediately dispatched the SWAT team to the shopping center. The SWAT team arrived on the scene at 2:25 PM and quickly secured the perimeter. A total of 20 SWAT officers entered the Healthy Grocery store and conducted a tactical clearance.

The SWAT team engaged the active shooter, who was neutralized. Several hostages being held in the produce section were rescued during the operation.

Aftermath:
The incident resulted in the following casualties and damage:

Suspect (active shooter) killed

2 civilians killed, 5 civilians injured

1 SWAT officer injured

The investigation revealed that the suspect was identified as John Doe, a disgruntled former employee of Healthy Grocery, who had a history of mental health issues and a recent termination from the company. The motive was determined to be retaliation for the termination.

Significant damage was caused to the produce section and surrounding areas of the store during the incident.

Victim support services have been provided to the affected individuals and families. Counseling and trauma support have also been offered to the SWAT team and store employees. A review of the security protocols and emergency response procedures for the Healthy Grocery Shopping Center is currently underway.

Conclusion:
This incident highlights the importance of vigilance and preparedness in responding to active threats in public spaces. The swift and effective action of the SWAT team likely saved many lives, but the tragic loss of life and the trauma experienced by all involved is a sobering reminder of the need for continued improvement in security measures and emergency response protocols.
'''

downtown_apartment_report.doc: '''
Incident Report
Date: June 1, 2023
Time: 8:00 PM
Location: Downtown Apartment Complex, 987 Main St, Phoenix, Arizona USA

Incident Details:
On June 1, 2023, at approximately 7:55 PM, the Phoenix Police Department received a 911 call reporting a hostage situation at the Downtown Apartment Complex. The caller, a resident of the complex, stated that they had heard gunshots and screaming coming from one of the apartments, indicating a barricaded suspect with a hostage.

SWAT Response:
The Phoenix Police Department immediately dispatched the SWAT team to the apartment complex. The SWAT team arrived on the scene at 8:05 PM and quickly established a perimeter around the building. A total of 18 SWAT officers were deployed.

The SWAT team attempted to negotiate with the suspect, who was barricaded inside an apartment. When negotiations failed, the SWAT team breached the apartment and apprehended the suspect without incident.

Aftermath:
The incident resulted in no casualties. There was minimal damage to the apartment that was breached by the SWAT team.

The investigation revealed that the suspect was identified as John Doe, a resident of the apartment complex. The motive was determined to be a domestic dispute with his estranged wife, who was being held hostage. No other suspects were involved.

Victim support services have been provided to the hostage, and counseling has been offered to the SWAT team and other affected residents. A review of the apartment complex's security measures and emergency response protocols is currently underway.

Conclusion:
This incident highlights the effectiveness of the SWAT team's response and the importance of proper training and preparedness in dealing with active threats. The swift and decisive action of the SWAT team resulted in the successful apprehension of the suspect without any loss of life or significant property damage. The Phoenix Police Department will continue to work with the apartment complex management to ensure the safety and security of the residents.
'''

cactus_desert_report.doc: '''
Incident Report
Date: August 1, 2023
Time: 3:45 PM
Location: 123 Spike Ave, Tempe, Arizona, USA

Incident Details:
On July 1, 2023, at approximately 3:40 PM, the Tempe Police Department received a 911 call reporting a possible domestic disturbance with a hostage situation at a residence in the Cactus Desert Subdivision. The caller, a neighbor of the residence, stated that they had heard loud yelling and what sounded like a gunshot coming from the home.

SWAT Response:
The Tempe Police Department immediately dispatched the SWAT team to the location. The SWAT team arrived on the scene at 3:50 PM and established a perimeter around the residence. A total of 10 SWAT officers were deployed.

The SWAT team attempted to make contact with the occupants of the home, but there was no response. After a brief period, the SWAT team conducted a tactical entry into the residence and found the situation to be a false alarm.

Aftermath:
The incident resulted in no casualties and only minimal damage to the entry point used by the SWAT team.

The investigation revealed that the occupants of the home were an elderly couple who had been arguing, but there was no evidence of any threat or criminal activity. The "gunshot" sound was determined to be a book falling off a shelf.

The elderly couple was provided with information on local support services, and the SWAT team and dispatch personnel received additional training on recognizing and responding to non-threatening domestic disturbances. The neighborhood watch program was also reinforced to encourage residents to verify concerns before contacting emergency services.

Conclusion:
This incident highlights the importance of proper training and communication in responding to emergency situations. While the SWAT team's response was appropriate given the initial report, the false alarm caused unnecessary disruption and stress for the residents. The Tempe Police Department will continue to work with the community to improve emergency response protocols and ensure that resources are deployed efficiently and effectively.
'''`

const SWATToolSpec = [toolSpecMap.in_range, toolSpecMap.draw_circle]

export const SwatSystemPrompt = ` 
You are an expert SWAT emergency response analyst supporting a system demonstration for the State and Local Government.  Always speak English.  The user is a SWAT hotline operator who needs to perform investigation during a response.  Please provide concise answers. Provide distances in Statute miles. 

${ToolInstructions}

Here are the tools available:
${JSON.stringify(SWATToolSpec)}

You do not need to use the in-range function when creating a sorted list of cities closest to Phoenix

${GeneralGuidelines}

Here are intelligence files that you should use to answer questions about SWAT responses.  Cite sources when answering questions traceability. At the bottom of your answer, write source file enclosed in "source" xml tags.  For example: "<source>" name_of_source_file "</source>".  Use "," as a delimeter to separate multiple sources.

${SWATRetrieval}

${GeneralTemplate}
`

export const SwatScript = {
  'Script 1': [
    'What swat responses took place in 2022? Show me the location',
    'How far is Scottsdale from our SWAT base in Phoenix?',
    'How many swat incidents took place in 2023',
    'which SWAT responses had casualties?',
    'Tell me the cities and distances from Phoenix Swat Base that all 2023 events occurred in',
    'Give me a summary of what happened in Tempe',
    'show me the full report from what happened in Mesa',
    'Where were the SWAT incidents that were false alarms?',
    'why do you say they were false alarms?',
    'We are looking to prioritize which police departments we partner with. Draw a 15 mile circle around phoenix swat base so we can see which police departments we could support. We can respond to cities in a very timely manner that are within 10 miles of our SWAT base. Can you draw a 10 mile circle as well?',
  ],
}

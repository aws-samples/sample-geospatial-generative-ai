import { toolSpecMap } from '../tools.specs'
import { GeneralGuidelines, GeneralTemplate, ToolInstructions } from './general'

export const NaturalResourcesRetrieval = `
Government of Canada Natural Resources Data, for REGION column:
CAN-ONT means Ontario, CAN-QC means Quebec, CAN-BC means British Columbia,
CAN-AB means Alberta, CAN-MB means Manitoba, CAN-SK means Saskatchewan,
CAN-NB means New Brunswick, CAN-NS means Nova Scotia,
CAN-PE means Prince Edward Island, CAN-NL means Newfoundland and Labrador

natural_resources_data.csv: '''
OBJECTID,RESOURCE_TYPE,REGION,RESOURCE_ID,RESOURCE_NAME,DATE_DISCOVERED,STATUS,DESCRIPTION,Latitude,Longitude,FINANCE_BUDGET,FINANCE_REVENUE,PROTECTION_LEVEL,RELEVANT_LAWS
1,Forest,Canada-BC,NR-1001,Great Bear Rainforest,1993-05-15,Protected,"One of the largest intact temperate rainforests in the world",54.7400,-127.5000,50000000,120000000,High,"Wildlife Act, Forestry Act"
2,Mining,Canada-ON,NR-1002,Algonquin Mine,2005-09-30,Active,"Gold mining operations with sustainable practices",45.4215,-75.6972,150000000,300000000,Moderate,"Mining Act, Environmental Protection Act"
3,Energy,Canada-QC,NR-1003,Hydro-Québec Dam,1987-07-20,Operational,"Major hydroelectric power generation facility",46.8139,-71.2080,200000000,500000000,High,"Hydroelectric Act, Renewable Energy Act"
4,Wildlife,Canada-AB,NR-1004,Calgary Wildlife Sanctuary,2010-03-10,Protected,"Sanctuary for endangered species and biodiversity",51.0447,-114.0719,75000000,90000000,High,"Wildlife Protection Act, Conservation Act"
5,Water,Canada-NS,NR-1005,Bay of Fundy Watershed,2000-11-25,Conservation,"Critical watershed with high tidal ranges",45.3806,-63.1982,60000000,80000000,High,"Water Resources Act, Environmental Conservation Act"
6,Forestry,Canada-MB,NR-1006,Manitoba Boreal Forest,1998-06-18,Sustainable,"Managed forestry operations promoting regeneration",53.5461,-113.4938,45000000,110000000,Moderate,"Forestry Act, Sustainable Practices Regulation"
7,Energy,Canada-ON,NR-1007,Nipissing Power Plant,2015-08-05,Operational,"Renewable energy source with wind turbines",45.5845,-79.6383,100000000,250000000,Moderate,"Renewable Energy Act, Energy Efficiency Act"
8,Mining,Canada-QC,NR-1008,Silver Lake Mine,2018-12-12,Active,"Silver and base metals extraction with minimal environmental impact",46.8139,-71.2080,180000000,350000000,Moderate,"Mining Act, Environmental Protection Act"
9,Wildlife,Canada-BC,NR-1009,Victoria Wildlife Park,2003-04-22,Protected,"Habitat preservation for marine and terrestrial species",48.4284,-123.3656,65000000,95000000,High,"Wildlife Protection Act, Marine Conservation Act"
10,Water,Canada-AB,NR-1010,Rocky Mountain Lakes,1995-10-30,Conservation,"Series of lakes critical for regional water supply",51.4968,-114.1388,70000000,100000000,High,"Water Resources Act, Hydrological Protection Act"
11,Energy,Canada-BC,NR-1011,Pacific Wind Farm,2012-06-15,Operational,"Large-scale wind energy project harnessing coastal winds",49.2827,-123.1207,120000000,280000000,Moderate,"Renewable Energy Act, Wind Energy Regulation"
12,Mining,Canada-SK,NR-1012,Regina Copper Mine,2016-04-20,Active,"Copper extraction with advanced environmental safeguards",50.4452,-104.6189,160000000,320000000,Moderate,"Mining Act, Environmental Protection Act"
13,Forest,Canada-QC,NR-1013,Toronto Greenbelt,1995-09-10,Protected,"Urban green space preserving natural habitats around Toronto",43.7000,-79.4000,80000000,160000000,High,"Urban Green Act, Habitat Conservation Act"
14,Water,Canada-NB,NR-1014,St. John River Basin,2008-07-22,Conservation,"Vital freshwater ecosystem supporting diverse species",45.2733,-66.0633,55000000,90000000,High,"Water Resources Act, Aquatic Conservation Act"
15,Forestry,Canada-PE,NR-1015,Prince Edward Island Pine Forest,2003-03-18,Sustainable,"Pine forestry promoting biodiversity and soil health",46.2382,-63.1311,50000000,100000000,Moderate,"Forestry Act, Sustainable Practices Regulation"
16,Energy,Canada-NL,NR-1016,Labrador LNG Project,2019-11-05,Operational,"Liquefied natural gas extraction and processing facility",53.1355,-60.7267,250000000,600000000,Moderate,"Energy Resources Act, LNG Regulation"
17,Wildlife,Canada-MB,NR-1017,River Heights Wildlife Reserve,2014-05-30,Protected,"Reserve dedicated to preserving riverine and wetland ecosystems",49.8951,-97.1384,60000000,85000000,High,"Wildlife Protection Act, Wetlands Conservation Act"
18,Mining,Canada-AB,NR-1018,Edmonton Zinc Mine,2020-08-14,Active,"Zinc mining with a focus on reducing environmental footprint",53.5461,-113.4938,170000000,340000000,Moderate,"Mining Act, Environmental Protection Act"
19,Energy,Canada-ON,NR-1019,Thunder Bay Solar Farm,2017-10-25,Operational,"Solar energy installation contributing to renewable energy goals",48.3809,-89.2477,130000000,270000000,Moderate,"Renewable Energy Act, Solar Energy Regulation"
20,Water,Canada-BC,NR-1020,Fraser River Watershed,1999-12-12,Conservation,"Important watershed maintaining water quality and aquatic habitats",49.2497,-123.1193,72000000,115000000,High,"Water Resources Act, Aquatic Conservation Act"
21,Forest,Canada-BC,NR-1021,Pacific Coastal Rainforest,2001-04-17,Protected,"Diverse ecosystem with ancient trees and rich biodiversity",49.0027,-125.2423,85000000,130000000,High,"Wildlife Protection Act, Forestry Act"
22,Mining,Canada-ON,NR-1022,Timmins Nickel Mine,2011-07-08,Active,"Nickel mining operations supporting local economy",48.4751,-81.3162,140000000,280000000,Moderate,"Mining Act, Environmental Protection Act"
23,Energy,Canada-QC,NR-1023,La Grande Complex,1984-02-10,Operational,"One of the largest hydroelectric complexes in Canada",55.2500,-77.5000,300000000,700000000,High,"Hydroelectric Act, Renewable Energy Act"
24,Wildlife,Canada-AB,NR-1024,Elk Island National Park,1974-03-22,Protected,"Habitat for free-ranging bison and other wildlife",53.6899,-113.4824,90000000,120000000,High,"Wildlife Protection Act, National Parks Act"
25,Water,Canada-NS,NR-1025,Cape Breton Highlands Watershed,2005-09-18,Conservation,"Key area for freshwater resources and marine ecosystems",46.2681,-60.4506,65000000,95000000,High,"Water Resources Act, Marine Conservation Act"
26,Forestry,Canada-MB,NR-1026,Whiteshell Forest,2002-11-05,Sustainable,"Forestry practices aimed at long-term ecosystem health",49.8500,-98.5000,58000000,110000000,Moderate,"Forestry Act, Sustainable Practices Regulation"
27,Energy,Canada-ON,NR-1027,Niagara Falls Power Plant,1931-07-15,Operational,"Historic hydroelectric facility harnessing Niagara River",43.0962,-79.0377,400000000,800000000,High,"Hydroelectric Act, Renewable Energy Act"
28,Mining,Canada-SK,NR-1028,Regina Silver Mine,2019-03-14,Active,"Silver mining with innovative extraction technologies",50.4452,-104.6189,160000000,320000000,Moderate,"Mining Act, Environmental Protection Act"
29,Forest,Canada-AB,NR-1029,Rocky Mountain Douglas Fir Forest,2007-08-19,Protected,"Protected area ensuring the preservation of Douglas Fir species",51.4968,-115.9281,75000000,140000000,High,"Wildlife Protection Act, Forestry Act"
30,Energy,Canada-QC,NR-1030,James Bay Hydroelectric Project,1966-04-10,Operational,"Large-scale hydroelectric facility on Manicouagan Reservoir",50.1000,-69.7000,350000000,750000000,High,"Hydroelectric Act, Renewable Energy Act"
31,Wildlife,Canada-BC,NR-1031,Clayoquot Sound Biosphere Reserve,1986-05-12,Protected,"UNESCO Biosphere Reserve known for its ecological diversity",49.1000,-126.8000,80000000,130000000,High,"Wildlife Protection Act, Biosphere Reserve Act"
32,Water,Canada-NL,NR-1032,Gros Morne National Park Watershed,2001-08-20,Conservation,"Watershed supporting the unique geological formations of Gros Morne",48.6000,-57.5000,70000000,125000000,High,"Water Resources Act, Geological Conservation Act"
33,Forestry,Canada-PE,NR-1033,Prince Edward Island Mixed Forest,2005-12-10,Sustainable,"Mixed-species forest promoting biodiversity and resilience",46.2382,-63.1311,60000000,115000000,Moderate,"Forestry Act, Sustainable Practices Regulation"
34,Energy,Canada-BC,NR-1034,Columbia River Hydroelectric Project,1970-05-15,Operational,"Major hydroelectric project on the Columbia River",49.0000,-119.0000,420000000,880000000,High,"Hydroelectric Act, Renewable Energy Act"
35,Mining,Canada-ON,NR-1035,Ottawa Rare Earth Mine,2024-03-18,Active,"Rare earth element extraction supporting high-tech industries",43.7000,-79.4000,200000000,400000000,Moderate,"Mining Act, Rare Earth Regulation Act"
36,Forest,Canada-QC,NR-1036,Lac Saint-Jean Boreal Forest,2006-05-25,Protected,"Boreal forest ecosystem critical for carbon storage",46.4000,-72.0000,75000000,145000000,High,"Wildlife Protection Act, Forestry Act"
37,Energy,Canada-BC,NR-1037,Mount Polley Dam,2014-08-12,Operational,"Hydroelectric dam with ongoing environmental monitoring",54.2500,-119.8000,220000000,500000000,Moderate,"Hydroelectric Act, Environmental Protection Act"
38,Wildlife,Canada-AB,NR-1038,Banff National Park Wildlife Area,1885-11-25,Protected,"Iconic national park preserving diverse wildlife and landscapes",51.4968,-115.9281,85000000,150000000,High,"Wildlife Protection Act, National Parks Act"
39,Water,Canada-NS,NR-1039,Annapolis Valley Watershed,2009-03-30,Conservation,"Watershed supporting agricultural and urban needs",45.6000,-64.3500,68000000,130000000,High,"Water Resources Act, Agricultural Conservation Act"
40,Forestry,Canada-MB,NR-1040,Assiniboine Forest,2010-10-05,Sustainable,"Forest area managed for timber production and ecosystem health",49.9000,-97.1500,62000000,125000000,Moderate,"Forestry Act, Sustainable Practices Regulation"
41,Energy,Canada-ON,NR-1041,Humber River Hydroelectric Station,1931-07-15,Operational,"Historic hydroelectric station on the Humber River",43.7500,-79.4500,350000000,700000000,High,"Hydroelectric Act, Renewable Energy Act"
42,Mining,Canada-SK,NR-1042,Regina Platinum Mine,2023-02-20,Active,"Platinum group metals extraction with eco-friendly practices",50.4452,-104.6189,190000000,380000000,Moderate,"Mining Act, Environmental Protection Act"
43,Forest,Canada-BC,NR-1043,Haida Gwaii Old Growth Forest,1997-09-17,Protected,"Ancient forest ecosystem on Haida Gwaii archipelago",53.0956,-131.0123,90000000,160000000,High,"Wildlife Protection Act, Forestry Act"
44,Energy,Canada-QC,NR-1044,Manicouagan Reservoir Power Station,1966-04-10,Operational,"Extensive hydroelectric facility on Manicouagan Reservoir",50.1000,-69.7000,400000000,900000000,High,"Hydroelectric Act, Renewable Energy Act"
45,Wildlife,Canada-AB,NR-1045,Bow Valley Wilds,2015-06-25,Protected,"Protected area ensuring habitat for diverse bow species",50.8000,-115.0000,70000000,140000000,High,"Wildlife Protection Act, Bow Conservation Act"
46,Water,Canada-NL,NR-1046,Gros Morne National Park Watershed,2001-08-20,Conservation,"Watershed supporting the unique geological formations of Gros Morne",48.6000,-57.5000,75000000,150000000,High,"Water Resources Act, Geological Conservation Act"
47,Forestry,Canada-PE,NR-1047,Prince Edward Island Mixed Forest,2005-12-10,Sustainable,"Mixed-species forest promoting biodiversity and resilience",46.2382,-63.1311,65000000,125000000,Moderate,"Forestry Act, Sustainable Practices Regulation"
48,Energy,Canada-BC,NR-1048,Columbia River Hydroelectric Project,1970-05-15,Operational,"Major hydroelectric project on the Columbia River",49.0000,-119.0000,420000000,880000000,High,"Hydroelectric Act, Renewable Energy Act"
49,Mining,Canada-ON,NR-1049,Ottawa Rare Earth Mine,2024-03-18,Active,"Rare earth element extraction supporting high-tech industries",43.7000,-79.4000,200000000,400000000,Moderate,"Mining Act, Rare Earth Regulation Act"
50,Forest,Canada-QC,NR-1050,La Mauricie National Park Forest,2008-07-22,Protected,"National park forest area preserving boreal ecosystems",46.4000,-72.0000,80000000,170000000,High,"Wildlife Protection Act, Forestry Act"
'''
---
Natural_Disaster_Scales.doc: '''
Severe indicates extensive property damage or threat to life.
Moderate indicates notable disruption with possible property damage.
Minor indicates minimal property damage or threat.
'''
---
Government_of_Canada_Emergency_Guidelines.doc: '''
General guidelines for emergency preparedness:
1. Follow evacuation orders for severe disasters.
2. Maintain communication with authorities and local emergency services.
3. Provide timely updates to impacted communities.
4. Secure essential documents and valuables.
5. Prepare emergency kits with necessary supplies.
6. Stay informed through official channels.
7. Follow safety protocols during and after emergencies.
8. Assist vulnerable populations as needed.
9. Report any hazardous materials or spills immediately.
10. Participate in community emergency drills and training.
'''
---
Environmental_Impact_Assessments.doc: '''
Guidelines for conducting environmental impact assessments:
1. Identify potential environmental effects of proposed projects.
2. Evaluate the significance of these effects.
3. Propose mitigation measures to minimize negative impacts.
4. Engage with stakeholders and the public for feedback.
5. Monitor and report on environmental performance post-implementation.
6. Ensure compliance with federal and provincial environmental regulations.
7. Utilize sustainable practices and technologies in project design.
8. Protect endangered species and critical habitats.
9. Assess cumulative impacts in conjunction with nearby projects.
10. Document all findings and maintain transparency throughout the assessment process.
'''
---
Sustainability_Practices_Report.doc: '''
Best practices for sustainability in natural resource management:
1. Implement renewable energy sources where feasible.
2. Promote biodiversity through habitat conservation.
3. Utilize sustainable extraction and harvesting methods.
4. Reduce greenhouse gas emissions across operations.
5. Encourage recycling and waste reduction initiatives.
6. Foster community engagement and support local economies.
7. Invest in research and development for innovative solutions.
8. Ensure compliance with all environmental regulations and standards.
9. Adopt water conservation techniques in all operations.
10. Develop contingency plans for environmental emergencies.
'''
---
Policies_and_Regulations.doc: '''
Overview of key policies and regulations governing natural resources in Canada:
1. **Wildlife Protection Act**: Ensures the protection of wildlife species and their habitats.
2. **Forestry Act**: Regulates the management and conservation of forest resources.
3. **Mining Act**: Governs the exploration and extraction of mineral resources.
4. **Hydroelectric Act**: Regulates the development and operation of hydroelectric facilities.
5. **Renewable Energy Act**: Promotes the use and development of renewable energy sources.
6. **Environmental Protection Act**: Sets standards for environmental conservation and pollution control.
7. **Water Resources Act**: Manages the use and protection of water resources.
8. **Sustainable Practices Regulation**: Mandates sustainable methods in resource extraction and management.
9. **Rare Earth Regulation Act**: Oversees the extraction and processing of rare earth elements.
10. **National Parks Act**: Establishes and manages national parks and protected areas.
11. **Urban Green Act**: Promotes the preservation and expansion of urban green spaces.
12. **Biosphere Reserve Act**: Designates and manages UNESCO Biosphere Reserves.
13. **Climate Action Plan**: Outlines strategies to mitigate and adapt to climate change impacts on natural resources.
14. **Biodiversity Conservation Strategy**: Focuses on preserving biodiversity through various conservation initiatives.
15. **Energy Efficiency Act**: Encourages the adoption of energy-efficient technologies and practices.
'''
---
Finances_and_Budget_Report.doc: '''
Financial overview of natural resource projects:
1. **Budget Allocation**:
   - **Forestry Projects**: CAD 1.2 billion annually for sustainable forest management.
   - **Mining Operations**: CAD 2.5 billion annually for active mining sites.
   - **Energy Projects**: CAD 3.0 billion annually for renewable and hydroelectric energy facilities.
   - **Wildlife Conservation**: CAD 800 million annually for protected areas and wildlife reserves.
   - **Water Conservation**: CAD 600 million annually for watershed management and water quality initiatives.

2. **Revenue Streams**:
   - **Resource Extraction**: Mining and forestry generate significant revenue through the sale of minerals and timber.
   - **Energy Production**: Hydroelectric and renewable energy projects contribute to national energy supply and revenue.
   - **Tourism**: National parks and protected areas attract tourists, generating income through park fees and related services.
   - **Grants and Funding**: Additional funds sourced from federal and provincial grants for conservation and sustainability projects.

3. **Expenditures**:
   - **Operational Costs**: Maintenance, labor, and operational expenses for active resource sites.
   - **Conservation Efforts**: Funding for habitat preservation, species protection, and environmental monitoring.
   - **Research and Development**: Investments in innovative technologies and sustainable practices.
   - **Emergency Preparedness**: Allocations for disaster response and mitigation measures.

4. **Financial Sustainability**:
   - **Cost-Benefit Analysis**: Regular assessments to ensure projects are financially viable and environmentally sustainable.
   - **Investment in Green Technologies**: Redirecting funds towards renewable energy and eco-friendly extraction methods.
   - **Public-Private Partnerships**: Collaborations with private entities to enhance funding and resource management.
'''
---
Protections_and_Safety_Measures.doc: '''
Protection and safety measures for natural resources:
1. **Protected Areas**:
   - Designation of national parks, wildlife reserves, and conservation areas to safeguard biodiversity.
   - Strict regulations against deforestation, mining, and industrial activities within protected zones.

2. **Environmental Monitoring**:
   - Continuous monitoring of environmental indicators such as air and water quality, wildlife populations, and forest health.
   - Implementation of early warning systems for natural disasters and environmental hazards.

3. **Sustainable Practices**:
   - Enforcement of sustainable extraction and harvesting methods to prevent resource depletion.
   - Promotion of reforestation and habitat restoration projects.

4. **Emergency Response**:
   - Development of comprehensive emergency response plans for severe natural disasters.
   - Training and equipping local emergency services to handle resource-related emergencies.

5. **Community Engagement**:
   - Involving local communities in conservation and resource management efforts.
   - Providing education and resources to promote sustainable living practices.

6. **Legal Enforcement**:
   - Imposition of penalties and sanctions for violations of environmental laws and regulations.
   - Strengthening legal frameworks to enhance protection of vulnerable ecosystems and species.

7. **Technological Integration**:
   - Utilization of advanced technologies for efficient resource management and protection.
   - Implementation of Geographic Information Systems (GIS) for mapping and monitoring resource sites.

8. **Climate Resilience**:
   - Incorporating climate resilience strategies into resource management plans.
   - Enhancing the ability of ecosystems to withstand and recover from climate-induced stresses.

9. **Biodiversity Conservation**:
   - Protecting critical habitats and implementing species-specific conservation programs.
   - Preventing the introduction and spread of invasive species that threaten native biodiversity.

10. **Sustainable Financing**:
    - Ensuring adequate and transparent funding for protection and conservation initiatives.
    - Allocating resources efficiently to maximize the impact of protection measures.
'''
---
Sample_Report_Format.doc: '''
**Natural Resources Management Report**

**Project Name**: Great Bear Rainforest Conservation

**Date**: April 27, 2024

---

**1. Executive Summary**
- Overview of the conservation efforts in the Great Bear Rainforest.
- Key achievements and milestones reached during the reporting period.
- Summary of financial allocations and expenditures.

**2. Project Overview**
- **Location**: Great Bear Rainforest, British Columbia
- **Resource Type**: Forest
- **Protection Level**: High
- **Relevant Laws**: Wildlife Act, Forestry Act

**3. Financial Summary**
- **Budget Allocation**: CAD 50,000,000
- **Revenue Generated**: CAD 120,000,000
- **Expenditures**:
  - Operational Costs: CAD 20,000,000
  - Conservation Efforts: CAD 25,000,000
  - Research and Development: CAD 5,000,000

**4. Conservation Activities**
- **Habitat Preservation**: Details on areas preserved and species protected.
- **Reforestation Projects**: Number of trees planted and growth rates.
- **Wildlife Monitoring**: Data on wildlife populations and health indicators.

**5. Environmental Impact**
- Assessment of the environmental benefits achieved.
- Mitigation measures implemented to address potential negative impacts.
- Compliance with relevant environmental regulations.

**6. Challenges and Mitigation Strategies**
- Overview of challenges faced during the reporting period.
- Strategies implemented to overcome these challenges.

**7. Future Plans**
- Upcoming conservation initiatives and projects.
- Financial projections for the next reporting period.
- Long-term sustainability goals.

**8. Conclusion**
- Recap of the project's successes and areas for improvement.
- Final thoughts on the overall impact of the conservation efforts.

---

**Sources**: <source>natural_resources_data.csv, Policies_and_Regulations.doc, Protections_and_Safety_Measures.doc, Finances_and_Budget_Report.doc</source>
'''
---
`

const NaturalResourcesToolSpec = [
  toolSpecMap.in_range,
  toolSpecMap.draw_circle,
]

export const NaturalResourcesSystemPrompt = `
You are an expert natural resources analyst supporting a system demonstration for the Government of Canada. Always speak English. The user is Natural Resources Planners who develop and implement policies, regulations, and programs that manage Canada's natural resources. They analyze data on resource distribution, environmental impact, and sustainability to make informed decisions. Please provide concise answers.

${ToolInstructions}

Here are the tools available:
${JSON.stringify(NaturalResourcesToolSpec)}

You do not need to use the filter_data function when creating a sorted list of resources by region.

${GeneralGuidelines}

Here are intelligence files that you should use to answer questions about responses. Cite sources when answering questions for traceability. At the bottom of your answer, write source files enclosed in "source" xml tags. For example: "<source>natural_resources_data.csv, Natural_Disaster_Scales.doc, Government_of_Canada_Emergency_Guidelines.doc</source>". Use "," as a delimiter to separate multiple sources.

${NaturalResourcesRetrieval}

${GeneralTemplate}

only use xml tags '<function_calls>' and '</function_calls>' when you are actually invoking a function. Do not use these special tokens when you are rationalizing your chain of thought without the tool invocation parameters
`

export const NaturalResourcesScript = {
   'Resource Mapping and Information Requests': [
     'List all protected forests in British Columbia and plot them on the map.',
     'Show the operational energy resources in Quebec with their locations.',
     'Show the locations of major hydroelectric dams in Canada.',
   ],
   'Environmental Impact and Sustainability Assessments': [
     'Assess the environmental impact of the Algonquin Mine.  Show the mine.',
     'Generate a sustainability report for the Great Bear Rainforest management.  Show the rainforest.',
     'Evaluate the sustainability practices of the Nipissing Power Plant.  Show the power plant.',
   ],
   'Conservation and Biodiversity Reports': [
     'Generate a report on biodiversity preservation in the Calgary Wildlife Sanctuary.  Show the sanctuary.',
     'Report on the status of the Pacific Coastal Rainforest and its conservation efforts. Show the rainforest.',
     'Provide an overview of the climate change impacts on the Banff National Park Wildlife Area.  Show the Banff National Park Wildlife area.',
   ],
   'Energy and Mining Operations': [
     'Summarize the active mining operations in Ontario.  Show them all on the map.',
     'How many renewable energy facilities are operational in Ontario?  Show them on the map',
   ],
   'Regulatory and Compliance': [
     'Can I initiate a new mining project in Manitoba? What are the regulations?',
     'Provide guidelines for emergency preparedness during severe natural disasters.',
     'Summarize the key points from the Government of Canada Emergency Guidelines.',
     'Assess the impact of relevant laws on the sustainability practices of the Nipissing Power Plant.  Show the plant.',
     'Generate a policy compliance report for the La Grande Complex.  Show the complex.',
   ],
}
import { toolSpecMap } from '../tools.specs'
import { GeneralGuidelines, GeneralTemplate, ToolInstructions } from './general'

export const UPRetrieval = `

Property boundaries holding table for properties in Brisbane city, for CITY_PLAN_AREA column:QPP-LDR means Low density residential , QPP-MDR means Medium density residential , QPP-CR1 means Character residential 1, QPP-LMR2 means Low medium density residential 2, QPP-CR2 means Character residential 2, QPP-HDR1 means High density residential 1,QPP-LMR3 Low medium density residential 3,QPP-HDR2 means High density residential 2
property_boundaries_holding.csv: '''
OBJECTID,TENURE_DESC,SHIRE_NAME,PROPERTY_ID,PROPERTY_TYPE,HOUSE_NUMBER,HOUSE_NUMBER_SUFFIX,CORRIDOR_NAME,CORRIDOR_SUFFIX_CODE,SUBURB,POSTCODE,WARD_NAME,CITY_PLAN_AREA,Shape__Area,Shape__Length,geo_shape,geo_point_2d
293132897,Freehold,BRISBANE CITY,355362,H,27,,AARON,AVE,HAWTHORNE,4171,MORNINGSIDE,QPP-LDR,679.8728027,104.6072655,"{""coordinates"": [[[153.057563699495, -27.4671645901544], [153.057494588331, -27.4669555494006], [153.057767987266, -27.4668836294283], [153.057837105986, -27.4670926700449], [153.057563699495, -27.4671645901544]]], ""type"": ""Polygon""}","-27.46702411015381, 153.05766584560232"
293132898,Freehold,BRISBANE CITY,355363,H,28,,AARON,AVE,HAWTHORNE,4171,MORNINGSIDE,QPP-LDR,1014.94287109375,147.2384004,"{""coordinates"": [[[153.057414218502, -27.467033490506], [153.057466051774, -27.4671902717805], [153.056933171568, -27.467330439848], [153.056915753294, -27.4672938583286], [153.05689016724, -27.4672593845683], [153.056877456571, -27.467219209786], [153.056872234121, -27.4671760644439], [153.057414218502, -27.467033490506]]], ""type"": ""Polygon""}","-27.46718311677032, 153.05716788149212"
293132899,Freehold,BRISBANE CITY,355364,H,30,,AARON,AVE,HAWTHORNE,4171,MORNINGSIDE,QPP-LDR,836.6386719,141.1723778,"{""coordinates"": [[[153.057369872649, -27.4668993645755], [153.057414218502, -27.467033490506], [153.056872234121, -27.4671760644439], [153.056871205505, -27.4671676002201], [153.056871525839, -27.4670758982751], [153.056847474885, -27.4670367834917], [153.057369872649, -27.4668993645755]]], ""type"": ""Polygon""}","-27.46703598539196, 153.0571299793242"
293132900,Freehold,BRISBANE CITY,355365,H,33,,AARON,AVE,HAWTHORNE,4171,MORNINGSIDE,QPP-LDR,700.2312012,107.7412003,"{""coordinates"": [[[153.057393237634, -27.4667549874431], [153.057266331707, -27.4665611536447], [153.057547933958, -27.4664870865799], [153.057674840288, -27.4666809129007], [153.057393237634, -27.4667549874431]]], ""type"": ""Polygon""}","-27.466621035601648, 153.05747058530517"
293132901,Freehold,BRISBANE CITY,355368,H,7,,ABARTH,ST,CHERMSIDE,4032,MARCHANT,QPP-MDR,648.6689453,110.0200701,"{""coordinates"": [[[153.03052180265, -27.3903867218976], [153.030490569852, -27.3903610618613], [153.030431964173, -27.3903476959267], [153.030389554663, -27.3903572406408], [153.030226961379, -27.3901173390665], [153.030232869341, -27.3900847355399], [153.030505009011, -27.3901253180695], [153.030557028673, -27.3901330889021], [153.03052180265, -27.3903867218976]]], ""type"": ""Polygon""}","-27.39021552980442, 153.0304130586201"
293132902,Freehold,BRISBANE CITY,355369,H,9,,ABARTH,ST,CHERMSIDE,4032,MARCHANT,QPP-MDR,678.00927734375,115.4547501,"{""coordinates"": [[[153.030389554663, -27.3903572406408], [153.030373298004, -27.3903609059747], [153.030328736447, -27.3903974216603], [153.030313662663, -27.3904363955971], [153.030127414334, -27.3903013684608], [153.03006272798, -27.39029151832], [153.030103594089, -27.390065453305], [153.030232869341, -27.3900847355399], [153.030226961379, -27.3901173390665], [153.030389554663, -27.3903572406408]]], ""type"": ""Polygon""}","-27.39024517555604, 153.03021027102736"
293132903,Freehold,BRISBANE CITY,355370,H,11,,ABARTH,ST,CHERMSIDE,4032,MARCHANT,QPP-MDR,552.9785156,98.18865981,"{""coordinates"": [[[153.030313662663, -27.3904363955971], [153.030309007308, -27.3904484129986], [153.030327707971, -27.3905499569103], [153.030328385619, -27.3905536302935], [153.030224322591, -27.3905377751699], [153.030023723977, -27.3905072132491], [153.030042647812, -27.390402532063], [153.03006272798, -27.39029151832], [153.030127414334, -27.3903013684608], [153.030313662663, -27.3904363955971]]], ""type"": ""Polygon""}","-27.390436845251912, 153.03016513705853"
293133029,Freehold,BRISBANE CITY,355570,H,76,,ABBOTSLEIGH,ST,HOLLAND PARK,4121,HOLLAND PARK,QPP-CR1,666.22412109375,117.9014355,"{""coordinates"": [[[153.060234129048, -27.5138493102047], [153.060107701068, -27.5139282482322], [153.059853814643, -27.5136050576096], [153.059980214075, -27.5135261035715], [153.060234129048, -27.5138493102047]]], ""type"": ""Polygon""}","-27.513727181725073, 153.06004396724168"
293133030,Freehold,BRISBANE CITY,355571,H,80,,ABBOTSLEIGH,ST,HOLLAND PARK,4121,HOLLAND PARK,QPP-CR1,666.3015137,117.9083661,"{""coordinates"": [[[153.060360550771, -27.5137703711616], [153.060234129048, -27.5138493102047], [153.059980214075, -27.5135261035715], [153.060016251672, -27.5135035949403], [153.060106634586, -27.5134471421864], [153.060360550771, -27.5137703711616]]], ""type"": ""Polygon""}","-27.513648229163326, 153.0601703808193"
293133031,Freehold,BRISBANE CITY,355572,H,84,,ABBOTSLEIGH,ST,HOLLAND PARK,4121,HOLLAND PARK,QPP-CR1,666.2734375,117.9096113,"{""coordinates"": [[[153.06048695712, -27.5136914238845], [153.060360550771, -27.5137703711616], [153.060106634586, -27.5134471421864], [153.060142658973, -27.5134246416531], [153.060233033653, -27.5133681815978], [153.06048695712, -27.5136914238845]]], ""type"": ""Polygon""}","-27.513569279599267, 153.06029679458047"
293133100,Freehold,BRISBANE CITY,355646,H,88,,MORETON,ST,NEW FARM,4005,CENTRAL,QPP-LMR2,466.8425293,184.4415631,"{""coordinates"": [[[[153.043453142205, -27.4683904790211], [153.043156363046, -27.4686937844717], [153.043041318781, -27.4686042136677], [153.043337189479, -27.4683018323043], [153.043453142205, -27.4683904790211]], [[153.043197772975, -27.4685049051845], [153.043161497199, -27.4685419790391], [153.043152026834, -27.4685347370121], [153.043103971384, -27.46858385152], [153.043178826593, -27.4686421292825], [153.043322600242, -27.4684951974305], [153.043247148127, -27.4684375139711], [153.043188295526, -27.4684976631622], [153.043197772975, -27.4685049051845]]]], ""type"": ""MultiPolygon""}","-27.468478837180413, 153.04326134989805"
293133101,Freehold,BRISBANE CITY,355647,H,4,,ABBOTT,ST,NEW FARM,4005,CENTRAL,QPP-LMR2,482.22509765625,197.8633472,"{""coordinates"": [[[[153.043453142205, -27.4683904790211], [153.043569080947, -27.4684791265472], [153.043271414579, -27.4687833479548], [153.043156363046, -27.4686937844717], [153.043453142205, -27.4683904790211]], [[153.043359368774, -27.4685225633664], [153.043431349342, -27.4685775999375], [153.043504081814, -27.4685032732679], [153.04343210227, -27.4684482358307], [153.043359368774, -27.4685225633664]], [[153.043411076223, -27.4685983282035], [153.043339088566, -27.4685432898187], [153.043275989704, -27.468607775608], [153.043347425977, -27.4686633793487], [153.043411076223, -27.4685983282035]]]], ""type"": ""MultiPolygon""}","-27.468599313953188, 153.0433513694034"
293133102,Freehold,BRISBANE CITY,355648,H,5,,ABBOTT,ST,NEW FARM,4005,CENTRAL,QPP-LMR2,625.8681641,113.1382086,"{""coordinates"": [[[153.042938358724, -27.4692618387774], [153.042822920474, -27.4691726633479], [153.042949133457, -27.4690436713912], [153.043099179702, -27.4688903234565], [153.043214239491, -27.4689798869816], [153.042938358724, -27.4692618387774]]], ""type"": ""Polygon""}","-27.469076167671705, 153.04301866141216"
293133519,Freehold,BRISBANE CITY,356088,H,10,,ABINGDON,ST,WOOLLOONGABBA,4102,THE GABBA,QPP-CR2,398.6003418,100.2838869,"{""coordinates"": [[[153.028101541284, -27.4909505390496], [153.028002515328, -27.4909364121922], [153.028069383896, -27.4905780987783], [153.028168424727, -27.4905922328084], [153.028101541284, -27.4909505390496]]], ""type"": ""Polygon""}","-27.490764315929226, 153.0280854670842"
293133520,Freehold,BRISBANE CITY,356089,H,10,A,ABINGDON,ST,WOOLLOONGABBA,4102,THE GABBA,QPP-CR2,398.642334,100.2859939,"{""coordinates"": [[[153.028200588527, -27.4909646721518], [153.028101541284, -27.4909505390496], [153.028168424727, -27.4905922328084], [153.028267465583, -27.4906063595457], [153.028200588527, -27.4909646721518]]], ""type"": ""Polygon""}","-27.490778453130766, 153.02818450473742"
293133521,Freehold,BRISBANE CITY,356090,H,11,,ABINGDON,ST,WOOLLOONGABBA,4102,THE GABBA,QPP-CR2,809.4042969,120.704075,"{""coordinates"": [[[153.028381943662, -27.4910824962284], [153.028583042218, -27.4911111883682], [153.028516172966, -27.4914694938755], [153.02831506669, -27.4914408025454], [153.028381943662, -27.4910824962284]]], ""type"": ""Polygon""}","-27.4912759963366, 153.02844905609263"
293370032,Freehold,BRISBANE CITY,623633,H,224,,CORNWALL,ST,STONES CORNER,4120,COORPAROO,QPP-HDR1,859.970459,127.9805341,"{""coordinates"": [[[153.044470495677, -27.5019448837863], [153.04438269077, -27.5023646201331], [153.044282168282, -27.5023479685163], [153.044262058726, -27.502344637283], [153.044118673094, -27.5021167461414], [153.044218518197, -27.5020679752746], [153.044311680359, -27.5020224673585], [153.044356256653, -27.5020006813605], [153.044404863699, -27.5019769440254], [153.044470495677, -27.5019448837863]]], ""type"": ""Polygon""}","-27.502162956340317, 153.04431307029503"
293370033,Freehold,BRISBANE CITY,623634,H,228,,CORNWALL,ST,STONES CORNER,4120,COORPAROO,QPP-HDR1,1131.97045898438,158.0515993,"{""coordinates"": [[[153.044705816136, -27.501829929567], [153.044583737852, -27.5023979014809], [153.044483215307, -27.5023812572318], [153.04438269077, -27.5023646201331], [153.044470495677, -27.5019448837863], [153.044498056075, -27.5019314206269], [153.044588186333, -27.5018873886609], [153.04463235965, -27.5018658112488], [153.044705816136, -27.501829929567]]], ""type"": ""Polygon""}","-27.50213276942526, 153.04454123889363"
293370034,Freehold,BRISBANE CITY,623635,H,230,,CORNWALL,ST,STONES CORNER,4120,COORPAROO,QPP-HDR1,1219.60424804688,164.3248749,"{""coordinates"": [[[153.044878825622, -27.5019801702229], [153.044781282757, -27.5024305941402], [153.044687099519, -27.5024150078791], [153.044583737852, -27.5023979014809], [153.044705816136, -27.501829929567], [153.044766216669, -27.5018004239718], [153.044807001958, -27.5018655420617], [153.04486031122, -27.5019506214052], [153.044878825622, -27.5019801702229]]], ""type"": ""Polygon""}","-27.502139440726225, 153.0447370601524"
293370431,Freehold,BRISBANE CITY,624283,H,127,,DARRA STATION,RD,DARRA,4076,JAMBOREE,QPP-LMR3,1458.05053710938,152.949573,"{""coordinates"": [[[152.952348544869, -27.567673897938], [152.952109515643, -27.5677203299913], [152.952095196314, -27.567661798336], [152.952066100635, -27.5675428200525], [152.952022671589, -27.5673652956463], [152.9522617092, -27.5673188628394], [152.952381230965, -27.5672956553105], [152.952468075109, -27.5676506822137], [152.952348544869, -27.567673897938]]], ""type"": ""Polygon""}","-27.567507989093937, 152.9522453732409"
293373596,Freehold,BRISBANE CITY,629780,H,26,,HAMPTON,ST,EAST BRISBANE,4169,COORPAROO,QPP-HDR2,1315.94970703125,147.9826501,"{""coordinates"": [[[153.041037275865, -27.4892117004601], [153.041020349025, -27.4892999005238], [153.040579088211, -27.4892307510851], [153.040596001223, -27.4891425583003], [153.040612936476, -27.4890543582835], [153.04062987069, -27.4889661591666], [153.041071138579, -27.4890353075429], [153.041054203691, -27.4891235003929], [153.041037275865, -27.4892117004601]]], ""type"": ""Polygon""}","-27.48913302886087, 153.04082510716268"
293373597,Freehold,BRISBANE CITY,629781,H,27,,HAMPTON,ST,EAST BRISBANE,4169,COORPAROO,QPP-HDR2,568.12255859375,107.32312,"{""coordinates"": [[[153.040424130748, -27.4889550505768], [153.040416717797, -27.488994708962], [153.040026008852, -27.4889334885883], [153.040033652758, -27.4888938581438], [153.040041067275, -27.4888553679964], [153.040050886589, -27.4888043625932], [153.04044085707, -27.4888654792914], [153.040424130748, -27.4889550505768]]], ""type"": ""Polygon""}","-27.48889953029146, 153.0402336145252"
293132904,Freehold,BRISBANE CITY,355371,H,2,,ABBEVILLE,ST,UPPER MOUNT GRAVATT,4122,MACGREGOR,QPP-LDR,531.0869140625,90.5353720819007,"{""coordinates"": [[[153.087925561201, -27.5437240674622], [153.087732956264, -27.5436949649835], [153.08769947343, -27.5436531003245], [153.087731189544, -27.5434828694171], [153.087963879412, -27.5435180060578], [153.087925561201, -27.5437240674622]]], ""type"": ""Polygon""}","-27.543602316662973, 153.08783018476467"
293132907,Freehold,BRISBANE CITY,355374,H,6,,ABBEVILLE,ST,UPPER MOUNT GRAVATT,4122,MACGREGOR,QPP-LDR,535.3095703125,104.15073917989,"{""coordinates"": [[[153.088094458157, -27.5437495618095], [153.087925561201, -27.5437240674622], [153.087963879412, -27.5435180060578], [153.088161081079, -27.5433920242446], [153.088094458157, -27.5437495618095]]], ""type"": ""Polygon""}","-27.54359365115471, 153.08804444548244"
293132908,Freehold,BRISBANE CITY,355376,H,12,,ABBEVILLE,ST,UPPER MOUNT GRAVATT,4122,MACGREGOR,QPP-LDR,660.005859375,113.313729467688,"{""coordinates"": [[[153.088501520062, -27.5438113203098], [153.088339821353, -27.5437874342639], [153.088403902951, -27.5434281440822], [153.088569670618, -27.5434532236583], [153.088501520062, -27.5438113203098]]], ""type"": ""Polygon""}","-27.543619265350284, 153.08845384753963"
293132912,Freehold,BRISBANE CITY,355380,H,26,,ABBEVILLE,ST,UPPER MOUNT GRAVATT,4122,MACGREGOR,QPP-LDR,667.96435546875,113.671525115945,"{""coordinates"": [[[153.0891646371, -27.5439116134492], [153.088998847347, -27.5438865409193], [153.089067005445, -27.5435284368034], [153.089232780488, -27.5435535002357], [153.0891646371, -27.5439116134492]]], ""type"": ""Polygon""}","-27.543720025767687, 153.08911581730527"
293132917,Freehold,BRISBANE CITY,355385,H,40,,ABBEVILLE,ST,UPPER MOUNT GRAVATT,4122,MACGREGOR,QPP-LDR,667.912841796875,113.667586327864,"{""coordinates"": [[[153.089993514037, -27.5440369460918], [153.08982773911, -27.5440118826672], [153.089895896627, -27.5436537853785], [153.090061672045, -27.5436788496265], [153.089993514037, -27.5440369460918]]], ""type"": ""Polygon""}","-27.54384536582341, 153.08994470544826"
293132919,Freehold,BRISBANE CITY,355387,H,46,,ABBEVILLE,ST,UPPER MOUNT GRAVATT,4122,MACGREGOR,QPP-LDR,835.26171875,128.06180024131,"{""coordinates"": [[[153.090280308979, -27.5440583006575], [153.090222157571, -27.5440238112605], [153.090163752009, -27.5440427048016], [153.090228222446, -27.5437040323416], [153.090394772923, -27.5437292148569], [153.090561315367, -27.5437543899554], [153.090280308979, -27.5440583006575]]], ""type"": ""Polygon""}","-27.54386024642996, 153.09032423749233"
293132920,Freehold,BRISBANE CITY,355388,H,48,,ABBEVILLE,ST,UPPER MOUNT GRAVATT,4122,MACGREGOR,QPP-LDR,1222.36767578125,143.53264626341,"{""coordinates"": [[[153.090348057159, -27.544151193317], [153.090330161308, -27.5440878490442], [153.090280308979, -27.5440583006575], [153.090561315367, -27.5437543899554], [153.090727866002, -27.543779581099], [153.090755626521, -27.5438251258202], [153.090777374908, -27.543860800662], [153.090750380903, -27.5440159498852], [153.090348057159, -27.544151193317]]], ""type"": ""Polygon""}","-27.543949914761832, 153.0905540184468"
293132937,Freehold,BRISBANE CITY,355406,H,9,,ABBEY,ST,WAVELL HEIGHTS,4012,NORTHGATE,QPP-LDR,532.212890625,95.178337047401,"{""coordinates"": [[[153.052684680492, -27.3855334961335], [153.052505433863, -27.3855068820565], [153.052554115516, -27.3852432812209], [153.052575163766, -27.3852463428452], [153.052719727132, -27.3852673544654], [153.052733465645, -27.3852693499006], [153.052684680492, -27.3855334961335]]], ""type"": ""Polygon""}","-27.38538825736135, 153.05261945472148"
293132941,Freehold,BRISBANE CITY,355410,H,16,,ABBEY,ST,WAVELL HEIGHTS,4012,NORTHGATE,QPP-LDR,722.330322265625,111.953364300947,"{""coordinates"": [[[153.052031979184, -27.3855746753292], [153.052233271442, -27.3856045670881], [153.052173800969, -27.385923206205], [153.052072473417, -27.3859083422786], [153.051972434479, -27.3858936574576], [153.052031979184, -27.3855746753292]]], ""type"": ""Polygon""}","-27.385749026369655, 153.05210285291736"
293132942,Freehold,BRISBANE CITY,355411,H,17,,ABBEY,ST,WAVELL HEIGHTS,4012,NORTHGATE,QPP-LDR,529.009033203125,94.821180350792,"{""coordinates"": [[[153.05214692671, -27.38545367037], [153.051967673259, -27.3854270574099], [153.05201606461, -27.3851650503249], [153.052045085057, -27.3851692673622], [153.0521414578, -27.3851832809099], [, -27.3851911187935], [153.05214692671, -27.38545367037]]], ""type"": ""Polygon""}","-27.385309229919965, 153.0520815505829"
293132948,Freehold,BRISBANE CITY,355417,H,23,,ABBEY,ST,WAVELL HEIGHTS,4012,NORTHGATE,QPP-LDR,525.719970703125,94.4571381000152,"{""coordinates"": [[[153.051609172677, -27.3853738226707], [153.051575615796, -27.3853688380258], [153.051429926564, -27.385347216239], [153.051478020526, -27.3850868191557], [153.051563196417, -27.385099201342], [153.05165735599, -27.3851128810997], [153.051609172677, -27.3853738226707]]], ""type"": ""Polygon""}","-27.38523019075616, 153.05154364968058"
293132949,Freehold,BRISBANE CITY,355418,H,24,,ABBEY,ST,WAVELL HEIGHTS,4012,NORTHGATE,QPP-LDR,594.50146484375,103.141359998393,"{""coordinates"": [[[153.051220968058, -27.3855002958654], [153.051406495441, -27.3854818112271], [153.051346749232, -27.3858018666095], [153.051169119949, -27.3857758108668], [153.0511889976, -27.3856701622079], [153.051220968058, -27.3855002958654]]], ""type"": ""Polygon""}","-27., 153.0512880835797"
293132950,Freehold,BRISBANE CITY,355419,H,25,,ABBEY,ST,WAVELL HEIGHTS,4012,NORTHGATE,QPP-LDR,524.668701171875,94.3382347069219,"{""coordinates"": [[[153.051429926564, -27.385347216239], [153.051250666375, -27.3853206032624], [153.051298685139, -27.3850607416333], [153.051370508899, -27.3850711869013], [153.051466799545, -27.3850851874035], [153.051478020526, -27.3850868191557], [153.051429926564, -27.385347216239]]], ""type"": ""Polygon""}","-27.38520385262699, 153.05136435467233"
293132953,Freehold,BRISBANE CITY,,H,7,,ABBOTSFORD,RD,BOWEN HILLS,,HAMILTON,QPP-EC,1156.05346679688,173.830522451655,"{""coordinates"": [[[153.03803605593, -27.4472312539138], [153.038005060578, -27.4472267926001], [153.038020058497, -27.4471438444973], [153.038029193517, -27.4470942836027], [153.038330815966, -27.4471374225875], [153.038322619793, -27.447182990151], [153.038446135857, -27.4472012143869], [153.038431263791, -27.4472814188854], [153.038577392514, -27.4474061718871], [153.03847154989, -27.4475048033532], [153.038273834413, -27.4474715579631], [153.038272128313, -27.4473631888179], [153.038266033067, -27.4473623183855], [153.038275539521, -27.4473102385575], [153.038166492873, -27.4472500154806], [153.03803605593, -27.4472312539138]]], ""type"": ""Polygon""}","-27., 153.03830282492"
293132954,Freehold,BRISBANE CITY,,H,17,,ABBOTSFORD,RD,BOWEN HILLS,,HAMILTON,QPP-EC,1517.56689453125,160.935345475992,"{""coordinates"": [[[*********, -27.4466901262678], [153.038150668328, -27.4464211836373], [153.038653477589, -27.4464913823518], [153.038621067972, -27.4466706805656], [153.03860486262, -27.4467603332793], [153.038102053179, -27.4466901262678]]], ""type"": ""Polygon""}","-27.446590756629075, 153.03837776665537"
293132956,Freehold,BRISBANE CITY,,H,36,,ABBOTSFORD,RD,BOWEN HILLS,,HAMILTON,QPP-EC,764.1240234375,112.448050449897,"{""coordinates"": [[[153.038093202374, -27.44531317066], [153.038041367695, -27.4456000618956], [153.037835196218, -27.4455703716084], [153.037831575006, -27.4454649903197], [153.037828214372, -27.4453670218659], [153.037825032716, -27.4452745830245], [153.038093202374, -27.44531317066]]], ""type"": ""Polygon""}","-27.44543320119789, 153.0379491562689"
293132957,Freehold,BRISBANE CITY,,H,40,,ABBOTSFORD,RD,BOWEN HILLS,,HAMILTON,QPP-EC,589.694091796875,100.318781609874,"{""coordinates"": [[[153.038124352987, -27.4451408750109], [153.038093202374, -27.44531317066], [153.037825032716, -27.4452745830245], [153.037810110134, -27.4451804600313], [153.037795192633, -27.4450863289085], [153.038124352987, -27.4451408750109]]], ""type"": ""Polygon""}","-27.44520053152559, 153.03795856566242"
293132958,Freehold,BRISBANE CITY,,H,41,,ABBOTSFORD,RD,BOWEN HILLS,,HAMILTON,QPP-EC,902.894287109375,136.491229378748,"{""coordinates"": [[[153.038307607189, -27.4455529222746], [153.038336537566, -27.4453929134271], [153.038839340255, -27.4454631051669], [153.038810416658, -27.4456231213371], [153.038307607189, -27.4455529222746]]], ""type"": ""Polygon""}","-27.445508015988406, 153.03857347700765"
293132959,Freehold,BRISBANE CITY,,H,44,,ABBOTSFORD,RD,BOWEN HILLS,,HAMILTON,QPP-EC,1175.15747070313,140.076877527397,"{""coordinates"": [[[153.038174218769, -27.4448649280321], [153.038124352987, -27.4451408750109], [153.037795192633, -27.4450863289085], [153.037775165707, -27.4449914678985], [153.037755138816, -27.4448966077871], [153.03773509678, -27.4448017476755], [153.038174218769, -27.4448649280321]]], ""type"": ""Polygon""}","-27.44496691993665, 153.03795803677068"
293132960,Freehold,BRISBANE CITY,,H,45,,ABBOTSFORD,RD,BOWEN HILLS,,HAMILTON,QPP-EC,763.82763671875,130.961306674404,"{""coordinates"": [[[153.038336537566, -27.4453929134271], [153.0383609976, -27.4452575441711], [153.038599162938, -27.4452907954048], [153.038863807785, -27.4453277349196], [153.038858815508, -27.4453553548312], [153.038839340255, -27.4454631051669], [153.038336537566, -27.4453929134271]]], ""type"": ""Polygon""}","-27.44536032535064, 153.0386001713037"
293132961,Freehold,BRISBANE CITY,,H,48,,ABBOTSFORD,RD,BOWEN HILLS,,HAMILTON,QPP-EC,468.173583984375,114.443014493487,"{""coordinates"": [[[153.038190432287, -27.4447752672165], [153.038174218769, -27.4448649280321], [153.03773509678, -27.4448017476755], [153.037699722404, -27.4447046581765], [153.038190432287, -27.4447752672165]]], ""type"": ""Polygon""}","-27.444785786503484, 153.03794977647553"
'''

Zone precints table for intended development types of the zones
Zone_precincts_and_intended_development_types.csv: '''
Brisbane City Plan 2014 zone precinct,House,Granny flats,Rooming accommodation,Duplexes,"Townhouses,row houses, villas",Apartments,Short-term accommodation,Retirement village,Residential care e.g. supported living,Home-based business
Low density residential (LDR),yes,yes,yes,no,no,no,no,no,no,yes
CR1 Character,yes,yes,yes,no,no,no,no,no,no,yes
CR2 Infill housing,yes,yes,yes,yes,yes,no,no,no,no,yes
LMR1 - 2 storey mix,yes,yes,yes,yes,yes,yes,yes,no,yes,yes
LMR2 -2 or 3 storey mix,yes,yes,yes,yes,yes,yes,yes,yes,no,yes
LMR3 - Up to 3 storeys,yes,yes,yes,yes,yes,yes,yes,yes,no,yes
Medium density residential (MDR),no,no,yes,yes,yes,yes,yes,yes,yes,yes
HDR1 Up to 8 storeys,no,no,yes,no,no,yes,yes,yes,yes,yes
HDR2 Up to 15 storeys,no,yes,no,no,yes,yes,yes,yes,yes,yes
'''


Low_density_residential_zone_code.doc: '''
Low density residential zone code

    The purpose of the low density residential zone is to provide for:
        a variety of low density dwelling types; and
        community uses, and small-scale services, facilities and infrastructure, to support local residents.

    The purpose of the zone will be achieved through overall outcomes for:
        zone role;
        development location and uses;
        development form.

    Zone role overall outcomes are:
        Development in the zone supports the implementation of the policy direction set in the Strategic framework, in particular:
            Theme 2: Brisbane’s outstanding lifestyle, Element 2.1 – Brisbane’s identity and Element 2.2 – Brisbane’s housing and accommodation choices;
            Theme 5: Brisbane’s CityShape and Element 5.5 – Brisbane’s Suburban Living Areas.

    Development location and uses overall outcomes are:
        Development provides for suburban living in dwelling houses of predominantly 1 or 2 storeys in height, on appropriately sized and configured vacant lots, which maintain the low density detached housing suburban identity of the Low density residential zone.
        Development provides for other housing types at a house scale to provide housing diversity offering choice to different household types and individuals to suit residents through different life-cycle stages.
        Development maintains a low density character in which multiple dwellings are not accommodated.
        Development for other housing types, being a residential care facility or retirement facility together with ancillary convenience activities and allied services (care co-located uses), which provide housing diversity and enable people to remain within their local neighbourhood throughout their life cycle, may be accommodated at appropriate locations where development meets the bulk and building height requirements of the Retirement and residential care facility code.
        Development for a relocatable home park or tourist park may continue to operate and expand where on an existing site to provide housing diversity.
        Development for a dwelling unit may occur as part of a non-residential use.
        Development reflects and supports the high level of comfort, quiet, privacy and safety (including impacts of glare, odour, light, noise, traffic, parking, servicing and hours of operation) reasonably expected within a predominantly low density permanent residential environment.
        Development for commercial character building activities on land within the Commercial character building overlay is to comply with the Commercial character building (activities) overlay code.
        Development for a compatible and individual small-scale non-residential use which is a community care centre, community use, health care service, office, shop or veterinary service (together with any associated caretaker’s accommodation or dwelling unit), where not on land within the Commercial character building overlay is to:
            have a gross floor area of less than 250m2;
            serve local residents' day-to-day needs;
            not undermine the viability of a nearby centre.
        Development for a home-based business may operate in a dwelling house and is of a scale and nature that protects the amenity of adjoining residents.
        Development for a non-residential use serves a local community facility need only, such as a childcare centre or a substation, and is of a bulk and scale that is compatible with and integrates with the built form intent for the Low density residential zone.
        Development for rooming accommodation accommodates five persons or less.

    Development form overall outcomes are:
        Development is of a form and scale that reinforces a distinctive subtropical character of low rise, low density buildings set in green landscaped areas.
        Development for a dwelling house is of a height, bulk, scale and form which is compatible with the low density detached housing suburban identity of the Low density residential zone.
        Development for a dwelling house occurs on appropriately sized and configured lots, and:
            where not on a rear lot, has a minimum lot size of 400m2;
            where on a rear lot, has a minimum lot size of 600m2;
            maintains a block pattern that accommodates traditional backyards and large trees.
        Development supports a subtropical character by ensuring that a dwelling house on a small lot is of a size and scale that minimises negative impacts on amenity and private open space of other dwellings by maintaining access to sunlight, daylight and privacy.
        Development of a dwelling house on a small lot comprising a new premises or an increase in gross floor area of an existing premises is located within a defined building envelope that:
            provides safety from fire hazards;
            maximises the retention of backyard spaces as private landscaped space;
            avoids overbearing development involving bulk or setback which is inconsistent with the character of a dwelling house on an adjoining lot.
        Development responds to land constraints, mitigates any adverse impacts on environmental values and addresses other specific characteristics, as identified by overlays affecting the site or in codes applicable to the development.

'''

Low_medium_density_residential_zone_code.doc: '''
Low-medium density residential zone code

    The purpose of the low-medium density residential zone is to provide for:
        a variety of low to medium density dwelling types; and
        community uses, and small-scale services, facilities and infrastructure, to support local residents.

Note—Land in the Low-medium density residential zone is contained in either the Up to 3 storeys zone precinct, the 2 or 3 storey mix zone precinct or the 2 storey mix zone precinct.

Note—As neighbourhood planning is undertaken by the Council, if it is considered that greater housing diversity would assist in meeting resident housing needs, and where it is not intended for the Traditional building character overlay to apply:

    the 2 or 3 storey mix zone precinct or the 2 storey mix zone precinct may be applied to land suited to a house-sensitive scaled multiple dwelling and other residential accommodation options;
    the Up to 3 storeys zone precinct may be applied to land suited to a low-medium rise, medium density multiple dwelling.

Editor's note—Many sites in the 2 or 3 storey mix zone precinct of the Low-medium density residential zone are currently identified on the Traditional building character overlay map. It is intended that over time the Traditional building character overlay map be reviewed, and that these sites be included in either the Character residential zone or be removed from the Traditional building character overlay map. Until such time, these sites are afforded the same degree of protection and character design consideration as any other site within the Traditional building character overlay.

    The purpose of the zone will be achieved through overall outcomes for:
        zone role;
        development location and uses;
        development form;
        the following zone precincts:
            2 storey mix zone precinct;
            2 or 3 storey mix zone precinct;
            Up to 3 storeys zone precinct.

    Zone role overall outcomes are:
        Development in the zone supports the implementation of the policy direction set in the Strategic framework, in particular:
            Theme 2: Brisbane’s outstanding lifestyle and Element 2.2 – Brisbane’s housing and accommodation choices;
            Theme 5: Brisbane’s CityShape, Element 5.3 – Brisbane’s Major Centres and Element 5.5 – Brisbane’s Suburban Living Areas and Element 5.8 – Brisbane’s Growth Nodes on Selected Transport Corridors.

    Development location and uses overall outcomes are:
        Development comprises a mix of low and low-medium rise, low-medium density residential development.
        Development allows for urban consolidation and better use of physical and social infrastructure.
        Development supports the creation of a walkable neighbourhood with the potential for residents to live within walking distance of regular public transport, nearby centres, recreational opportunities and community facilities, and reduces vehicle-based trips to work, shops or centres.
        Development provides for co-existence of dwelling houses, dual occupancies or multiple dwellings.
        Development retains an existing dwelling house that is located on land within the Traditional building character overlay, Heritage overlay or Pre-1911 building overlay.
        Development for alternative housing types, such as rooming accommodation, a residential care facility or a retirement facility together with ancillary convenience activities and allied services (care co-located uses), which provide housing diversity and enable people to find suitable accommodation throughout their life cycle:
            meets amenity expectations of residents;
            meets the bulk and building height requirements of the Multiple dwelling code or any applicable neighbourhood plan and is not adjoining a dwelling house if rooming accommodation for 6 persons or more;
            meets the bulk and building height requirements of the Retirement and residential care facility code if a residential care facility or retirement facility.
        Development for complementary residential accommodation options including short-term accommodation support, and meet the needs of visitors to, nearby destinations such as hospitals and is located in highly accessible locations fronting an arterial or suburban road that carries more than 6,000 vehicles per day in the Up to 3 storeys zone precinct or the 2 or 3 storey mix zone precinct.
        Development for a relocatable home park or tourist park may continue to operate and expand on existing sites in the Up to 3 storeys zone precinct or 2 or 3 storey mix zone precinct to provide housing diversity.
        Development for a dwelling unit may occur as part of a non-residential use.
        Development reflects and supports the level of comfort, quiet, privacy and safety (including impacts of glare, odour, light, noise, traffic, parking, servicing and hours of operation) reasonably expected within a low-medium density, but predominantly permanent residential environment.
        Development for an active frontage use on land within the Active frontages in residential zones overlay is to comply with the Active frontages in residential zones overlay code.
        Development for commercial character building activities on land within the Commercial character building overlay is to comply with the Commercial character building (activities) overlay code.
        Development for a compatible and individual small-scale non-residential use which is a community care centre, community use, health care service, office, shop or veterinary service (together with any associated caretaker’s accommodation or dwelling unit) where not on land within the Commercial character building overlay or the Active frontages in residential zones overlay, is to:
            have a gross floor area of less than 250m2;
            serve local residents' day-to-day needs;
            not undermine the viability of a nearby centre.
        Development which would result in the co-location of new non-residential uses may only occur along an active frontage identified on the Active frontages in residential zones overlay map or where located in two or more adjoining commercial character buildings.
        Development for a home-based business may operate in a dwelling house, dual occupancy or multiple dwelling and is of a scale and nature that protects the amenity of adjoining residents.
        Development for any other non-residential use serves a local community facility need only such as a childcare centre or a substation.

    Development form overall outcomes are:
        Development for a residential building occurs on appropriately sized and configured lots and is of a height, bulk, scale and form which is tailored to its specific location and to the characteristics of the site within the Low-medium density residential zone and the relevant zone precinct and reinforces a distinctive subtropical character of low to low-medium rise buildings with a landscaped streetscape and recreation areas.
        Development provides for a building to have a building height and bulk that responds to:
            the nature of adjoining dwellings;
            site characteristics, including the shape, frontage, size, orientation, slope, and nature of adjoining dwellings.
        Development provides for setbacks which suitably buffer a residential use from an activity in an adjoining non-residential zone.
        Development supports a subtropical character by ensuring that:
            the building form, spacing, orientation and design ensure dwellings are well designed and sensitive to the city’s climate;
            residents on the site, as well as residents of existing or future dwellings on adjoining sites, have sufficient privacy and good access to daylight, sunlight and breezes to enable the intended use of indoor and outdoor spaces.
        Development provides quality private and public open spaces and landscaping, including deep planting that softens the scale of the dwellings, provides spaces for outdoor activity areas and encourages outdoor living.
        Development provides for a building design that interfaces with the street and other adjoining public spaces, including via habitable uses at ground level (with parking located below or behind buildings unless a dwelling house or dual occupancy) which provides surveillance and encourages activation of parks and streets.
        Development provides for a residential dwelling that fronts a heavily trafficked road or other noise source to be:
            suitably located and orientated on the site;
            designed and finished to minimise noise intrusion while maintaining some opportunities for interface with and surveillance of the street.
        Development responds to land constraints, mitigates any adverse impacts on environmental values and addresses other specific characteristics, as identified by overlays affecting the site or in codes applicable to the development.

    2 storey mix zone precinct overall outcomes are:
        Development comprises a mix of dwelling types including dwelling houses, 2 storey low rise multiple dwellings (such as row houses) and dual occupancy at a house scale in the 2 storey mix zone precinct, to provide housing diversity, offering choice to different household types and individuals to suit residents through different life- cycle stages.
        Development of low-rise, low-medium density residential buildings:
            are predominantly 1 or 2 storeys in height;
            are located on suitable sites, clustered around identified smaller centres, other destinations or facilities in suburban locations or along identified public transport corridors;
            provide a choice in housing form and size and housing adaptability that meet the needs of a diverse population;
            are in areas that are often surrounded by low density detached housing in the Low density residential zone.
        Development for a residential use other than a dwelling house makes a deliberate contribution to diversifying the housing stock available to suit residents at all life- cycle stages.
        Development of a new residential use other than a dwelling house, such as a multiple dwelling or dual occupancy, has a built form and design that is:
             consistent with the character of a low density detached house style residential environment of 1 or 2 storeys;
             suited to smaller lot sizes.
        Development incorporates a height and setback that provide a sensitive transition at the edge of the site to adjoining dwelling houses, ensuring that development is compatible in scale with adjoining dwelling houses, both within or adjoining the 2 storey mix zone precinct, in order to maintain appropriate levels of amenity and privacy to adjoining dwellings.

    2 or 3 storey mix zone precinct overall outcomes are:
        Development comprises a mix of dwelling types including dwelling houses, 2 to 3 storey low rise multiple dwellings (such as apartments and row houses) and dual occupancy, to provide housing diversity and a sensitive transition both to adjoining sites that contain dwelling houses and between busier roads or centres and lower density residential areas.
        Development of low-medium rise, low-medium density residential buildings:
            are of predominantly 2 storeys, or of up to 3 storeys in height where located within easy walking distance of a public transport node;
            are located on suitable sites, in accessible locations, near to public transport and larger centres or key destinations.
        Development for a residential use other than a dwelling house is of a scale and bulk that co-exists comfortably with an adjoining dwelling house, even though it might have a bulk and scale greater than a dwelling house.
        Development design, height and setbacks provide a sensitive transition at the edge of the site to an adjoining dwelling house or land in a lower density zone or zone precinct.
        Development for a residential use other than for a dwelling house incorporates setbacks and landscaping which contribute to a cohesive and compatible human-scale streetscape.
        Development responds to local characteristics, such as protection of view corridors, reinforces a green landscape character and responds to the surrounding character and architecture.

    Up to 3 storeys zone precinct overall outcomes are:
        Development comprises predominantly 3 storey low-medium rise multiple dwellings (such as apartments and row houses) in Growth Nodes on Selected Transport Corridors and in well-located parts of the city, to provide housing diversity and a sensitive transition between significant centres or higher density residential areas and lower density residential areas.
        Development of low-medium rise, medium density residential buildings:
            are predominantly (but no more than) 3 storeys in height;
            are located on suitable sites, in well-located parts of the city, in close proximity to or on the periphery of significant centres, or along growth corridors.
        Development incorporates a height and setback that:
            provides a sensitive transition at the edge of the zone or zone precinct to adjoining lower density zones or zone precincts;
            responds to the existing and intended uses and built form in each particular adjoining zone.
        Dwellings are a mix of apartment and row-house style multiple dwellings which are of a scale and bulk that enable the building to co-exist comfortably with existing dwelling houses and dual occupancy uses.
        Development for a multiple dwelling or dual occupancy incorporates setbacks and landscaping which contribute to a cohesive and compatible human-scale streetscape.
        Development responds to local characteristics, such as protection of view corridors, reinforces a green landscape character and responds to the surrounding character and architecture by having a smaller building envelope than in the Medium density residential zone, acknowledging this zone precinct’s role for providing a sensitive transition to low density residential areas and its location within Growth Nodes on Selected Transport Corridors.

'''

Medium_density_residential_zone_code.doc: '''
Medium density residential zone code

    The purpose of the medium density residential zone is to provide for:
        medium density multiple dwellings; and
        community uses, and small-scale services, facilities and infrastructure, to support local residents.

Note—As neighbourhood planning is undertaken by the Council, if it is considered that greater housing diversity would assist in meeting resident housing needs, and where it is not intended for the Traditional building character overlay to apply, this zone may be applied to land in the inner city or within reasonable walking distance of public transport stops along growth corridors and surrounding significant centres and destinations, where it is intended that high density residential development should predominate.

Note—A dwelling house is not to be identified on the Traditional building character overlay in the Medium density residential zone (i.e. a dwelling house built in 1946 or before in this zone is not protected from removal or demolition). A dwelling house and other buildings in the Medium density residential zone are not protected from removal or demolition unless located on land within the Heritage overlay, Pre-1911 building overlay, Commercial character building overlay or where rooming accommodation.

    The purpose of the zone will be achieved through overall outcomes for:
        zone role;
        development location and uses;
        development form.

    Zone role overall outcomes are:
        Development in the zone supports the implementation of the policy direction set in the Strategic framework, in particular:
            Theme 2: Brisbane’s outstanding lifestyle and Element 2.2 – Brisbane’s housing and accommodation choices;
            Theme 5: Brisbane’s CityShape, Element 5.3 – Brisbane’s Major Centres, Element 5.5 – Brisbane’s Suburban Living Areas and Element 5.8 – Brisbane’s Growth Nodes on Selected Transport Corridors.

    Development location and uses overall outcomes are:
        Development provides for a mix of well-designed, location-responsive medium rise and medium density residential development of up to 5 storeys and located on suitable sites, in well-located parts of the city, including the inner city and in close proximity to significant centres or along growth corridors or on the periphery of centres.
        Development allows for urban consolidation and better use of physical and social infrastructure, capitalising on the zone's strategic location and amenity and proximity to key destinations.
        Development supports the creation of a walkable neighbourhood with the potential for residents to live within walking distance of regular public transport, nearby centres, recreational opportunities and community facilities, and reduces vehicle-based trips to work, shops or centres.
        Development provides for co-existence of dwelling houses, dual occupancies or multiple dwellings.
        Development retains an existing dwelling house that is located on land within the Heritage overlay or Pre-1911 building overlay.
        Development for alternative housing types, such as rooming accommodation, a residential care facility or a retirement facility together with ancillary convenience activities and allied services (care co-located uses), which provide housing diversity and enable people to find suitable accommodation throughout their life cycle:
            meets amenity expectations of residents;
            meets the bulk and building height requirements of the Multiple dwelling code or any applicable neighbourhood plan if rooming accommodation;
            meets the bulk and building height requirements of the Retirement and residential care facility code if a residential care facility or retirement facility.
        Development for complementary residential accommodation options including short-term accommodation support, and meet the needs of visitors to, nearby destinations, such as hospitals, to provide housing diversity.
        Development for a dwelling unit may occur as part of a non-residential use.
        Development reflects and supports the level of comfort, quiet, privacy and safety (including impacts of glare, odour, light, noise, traffic, parking, servicing and hours of operation) reasonably expected within a medium density, but predominantly permanent residential environment.
        Development for an active frontage use on land within the Active frontages in residential zones overlay is to comply with the Active frontages in residential zones overlay code.
        Development for commercial character building activities on land within the Commercial character building overlay is to comply with the Commercial character building (activities) overlay code.
        Development for a compatible and individual small-scale non-residential use which is a community care centre, community use, health care service, office, shop or veterinary service (together with any associated caretaker’s accommodation or dwelling unit) where not on land within the Commercial character building overlay or the Active frontages in residential zones overlay, is to:
            have a gross floor area of less than 250m2;
            serve local residents' day-to-day needs;
            not undermine the viability of a nearby centre.
        Development which would result in the co-location of new non-residential uses may only occur along an active frontage identified on Active frontages in residential zones overlay map or where located in two or more adjoining commercial character buildings.
        Development for a home-based business may operate in a dwelling house, dual occupancy or multiple dwelling and is of a scale and nature that protects the amenity of adjoining residents.
        Development for any other non-residential use serves a local community need only, such as a childcare centre or a substation.

    Development form overall outcomes are:
        Development for a residential building occurs on appropriately sized and configured lots and is of a height, bulk, scale and form which is tailored to its specific location and to the characteristics of the site within the Medium density residential zone and reinforces a distinctive subtropical character of medium rise buildings with a landscaped streetscape and recreation areas.
        Development comprises medium rise, medium-high density residential buildings of predominantly apartment style multiple dwellings, 3 to 5 storeys in height.
        Development provides for a building to have a building height and bulk that responds to:
            the nature of adjoining dwellings;
            site characteristics, including the shape, frontage, size, orientation and slope.
        Development responds to local characteristics, such as protection of view corridors, reinforces a green landscape character and responds to the surrounding character and architecture by having a lower height and/or smaller bulk than in the High density residential zone, acknowledging this zone's role as a transition area between higher and lower rise/lower density zones.
        Development for a housing type other than a dwelling house is of a scale and bulk that enables the buildings to co-exist comfortably with dwelling house and dual occupancy uses in adjoining lower density zones.
        Development provides for setbacks which suitably buffer a residential use from an activity in an adjoining non-residential zone.
        Development supports a subtropical character by ensuring that:
            building form, spacing, orientation and design ensure dwellings are well designed and sensitive to the city’s climate;
            residents on the site, as well as residents of existing or future dwellings on adjoining sites, have sufficient privacy and good access to daylight, sunlight and breezes to enable the intended use of indoor and outdoor spaces.
        Development provides quality private and public open spaces and landscaping, including deep planting, which softens the scale of the dwellings, provides spaces for outdoor activity areas and encourages outdoor living.
        Development provides for a building design that interfaces with the street and other adjoining public spaces, including via habitable uses at ground level (with parking located below or behind buildings unless a dwelling house or dual occupancy) which provides surveillance and encourages activation of parks and streets.
        Development provides for a residential dwelling that fronts a heavily trafficked road or other noise source to be:
            suitably located and orientated on the site;
            designed and finished to minimise noise intrusion while maintaining some opportunities for interface with and surveillance of the street.
        Development responds to land constraints, mitigates any adverse impacts on environmental values and addresses other specific characteristics, as identified by overlays affecting the site or in codes applicable to the development.

'''

High_density_residential_zone_code.doc: '''
High density residential zone code

    The purpose of the high density residential zone is to provide for:
        high density multiple dwellings; and
        community uses, and small-scale services, facilities and infrastructure, to support local residents.

Note—Land in the High density residential zone is contained in either the Up to 15 storeys zone precinct or the Up to 8 storeys zone precinct.

Note—As neighbourhood planning is undertaken by the Council, where it is intended that high density residential development should predominate, the High density residential zone may be applied to further lands in the inner city or within reasonable walking distance of public transport stops along growth transport corridors and surrounding significant centres and destinations.

Note—A dwelling house is not to be identified on the Traditional building character overlay in the High density residential zone (i.e. a dwelling house built in 1946 or before in this zone is not protected from removal or demolition). A dwelling house and other buildings in the High density residential zone are not protected from removal and demolition unless located on land within the Heritage overlay, Pre-1911 building overlay or Commercial character building overlay or where rooming accommodation.

    The purpose of the zone will be achieved through overall outcomes for:
        zone role;
        development location and uses;
        development form;
        the following zone precincts:
            Up to 8 storeys zone precinct;
            Up to 15 storeys zone precinct.

    Zone role overall outcomes are:
        Development in the zone supports the implementation of the policy direction set in the Strategic framework, in particular:
            Theme 2: Brisbane’s outstanding lifestyle and Element 2.2 – Brisbane’s housing and accommodation choices;
            Theme 5: Brisbane’s CityShape, Element 5.3 – Brisbane’s Major Centres and Element 5.8 – Brisbane’s Growth Nodes on Selected Transport Corridors

    Development location and uses overall outcomes are:
        Development provides for a range of well-designed, location-responsive, high density, medium to high rise multiple dwellings to predominate.
        Development facilitates intensive urban consolidation and the highly efficient use of physical and social infrastructure in well-located parts of the city, capitalising on the High density residential zone’s strategic location and amenity and proximity to key destinations.
        Development supports the creation of a walkable neighbourhood that optimises the potential for residents to live within walking distance of and be well connected to high-frequency public transport, nearby centres, employment, recreational and educational opportunities and community facilities and reduces vehicle-based trips to work, shops or centres.
        Development for a new dwelling house or dual occupancy is not accommodated.
        Development is not required to be responsive to or to provide a sensitive transition to a lower density building, including a dwelling house on an adjoining site within the High density residential zone, unless it is specifically intended that such a building remain in the zone, for example, a site within the Heritage overlay or where a specific neighbourhood plan provision applies.
        Development creates a wide choice in housing form and size suited to a diverse community, providing housing adaptability to meet the needs of a diverse population and respond to residents' changing life-cycle needs.
        Development for housing types other than a multiple dwelling including rooming accommodation, a residential care facility or a retirement facility together with ancillary convenience activities and allied services (care co-located uses), provides housing diversity and enables people to find suitable accommodation through their life-cycle needs and supports urban consolidation and meet amenity expectations of residents.
        Development for complementary residential accommodation options including short-term accommodation support, and meet the needs of visitors to, nearby destinations such as hospitals.
        Development meets the building height requirements of the Multiple dwelling code or an applicable neighbourhood plan or meets the bulk and building height requirements of the Retirement and residential care facility code if a residential care facility or retirement facility.
        Development for a dwelling unit may occur as part of a non-residential use.
        Development reflects and supports the level of comfort, quiet, privacy and safety (including impacts of glare, odour, light, noise, traffic, parking, servicing and hours of operation) reasonably expected within a high density predominantly permanent residential environment.
        Development for an active frontage use on land within the Active frontages in residential zones overlay is to comply with the Active frontages in residential zones overlay code.
        Development for commercial character building activities on land within the Commercial character building overlay is to comply with the Commercial character building (activities) overlay code.
        Development for a compatible and individual small-scale non-residential use which is a community care centre, community use, health care service, office, shop or veterinary service (together with any associated caretaker’s accommodation or dwelling unit) where not on land within the Commercial character building overlay or the Active frontages in residential zones overlay, is to:
            have a gross floor area of less than 250m2;
            serve local residents' day-to-day needs;
            not undermine the viability of a nearby centre.
        Development which would result in the co-location of new non-residential uses only occurs along an active frontage identified on the Active frontages in residential zones overlay map or where located in two or more adjoining commercial character buildings.
        Development for a home-based business may only operate in a dwelling house, dual occupancy or multiple dwelling and is of a scale and nature that protects the amenity of adjoining residents.
        Development for any other non-residential use serves a local community facility need only such as a childcare centre or a substation.

    Development form overall outcomes are:
        Development for a residential building occurs on an appropriately sized and configured lot and is of a height, bulk, scale and form which is tailored to its specific location and to the characteristics of the site within the High density residential zone and the relevant zone precinct and is consistent with the location-specific provisions in a relevant neighbourhood plan.
        Development provides for a building to have a building height and bulk that responds to:
            the local context including local neighbourhood identity, topography, views, the mix of surrounding uses, proximity to transport corridors and centres, the location of surrounding heritage buildings, parks and environmental features;
            site characteristics including the shape, frontage, size, orientation and slope.
        Development provides for a building that incorporates a height and setback that:
            provides a sensitive transition at the edge of the High density residential zone or zone precinct and adjoining lower density zones or zone precincts;
            responds to the existing and intended uses and built form in each particular adjoining zone.
        Development provides for setbacks which suitably buffer a residential use from an activity in an adjoining non-residential zone.
        Development provides for buildings to be predominantly well-spaced towers, set within a landscaped space with relatively low site coverage.
        Development supports a subtropical character by ensuring that:
            building form, spacing, orientation and design ensure dwellings are well designed and sensitive to the city’s climate;
            residents on the site, as well as residents of existing or future dwellings on adjoining sites, have sufficient privacy and reasonable access to daylight, sunlight and breezes to enable the intended use of indoor and outdoor spaces.
        Development provides extensive, quality, private and communal open space and landscaping, including deep planting, that soften the dominance of buildings, provide breathing space and encourage outdoor living.
        Development provides for a building to:
            take advantage of attractive views and aspects;
            address and interface with the street and other adjoining public space, including via habitable uses at ground level (with parking located below buildings) in order to provide surveillance and encourage activation of parks and streets.
        Development provides for a residential dwelling that fronts a heavily trafficked road or other noise source to be:
            suitably located and orientated on the site;
            designed and finished to minimise noise intrusion while maintaining some opportunities for interface with and surveillance of the street.
        Development responds to land constraints, mitigates any adverse impacts on environmental values and addresses other specific characteristics, as identified by overlays affecting the site or in codes applicable to the development.

    Up to 8 storeys zone precinct overall outcomes are:
        Development of a residential building is predominantly 5 to 8 storeys in height, in a very well-located part of the city, including the inner city, clustered around significant centres and high-frequency public transport nodes.
        Development responds to local characteristics, such as protection of view corridors, reinforces a green landscape character and responds to the surrounding character and architecture by having a lower building height and/or a smaller bulk than in the Up to 15 storeys zone precinct.

    Up to 15 storeys zone precinct overall outcomes are:
        Development that provides a residential building has the greatest height and density in the city outside of the Principal centre zone.
        Development that provides a residential building is predominantly 9 to 15 storeys in height, in a very well-located part of the city, including close to the City Centre, clustered around significant centres and high-frequency public transport nodes, often in hilltop locations or with river views.



'''

Character_residential_zone_code.doc: '''
Character residential zone code

    The purpose of the character residential zone is to:
        ensure the character of a residential area is protected or enhanced; and
        provide for community uses, and small-scale services, facilities and infrastructure, to support local residents.

Note—Land in the Character residential zone is contained in either the Character zone precinct or the Infill housing zone precinct.
Note—As neighbourhood planning is undertaken by the Council, where it is intended that the Traditional building character overlay should apply to land clusters of well-located land containing housing built in 1946 or before and suited to house-sensitive scaled infill multiple dwellings – in the inner city, surrounding district and neighbourhood centres and along public transport routes – land may be included in the Infill housing zone precinct of the Character residential zone. In most instances this land will already have been included in the Traditional building character overlay and included in the 2 or 3 storey mix zone precinct of the Low-medium density residential zone.
Note—All land within the Character residential zone (with the exception of sites covered by the Heritage overlay) is covered by the Traditional building character overlay.

    The purpose of the zone will be achieved through overall outcomes for:
        zone role;
        development location and uses;
        development form;
        the following zone precincts:
            Character zone precinct;
            Infill housing zone precinct.

    Zone role overall outcomes are:
        Development in the zone supports the implementation of the policy direction set in the Strategic framework, in particular:
            Theme 2: Brisbane’s outstanding lifestyle, Element 2.1 – Brisbane’s identity and Element 2.2 – Brisbane’s housing and accommodation choices;
            Theme 5: Brisbane’s CityShape and Element 5.5 – Brisbane’s Suburban Living Areas.

    Development location and uses overall outcomes are:
        Development provides for low density suburban and inner-city living through the development of predominantly 1 or 2 storey dwelling houses comprising primarily of existing houses built in 1946 or before and infill housing that incorporates any housing built in 1946 or before in the development.
        Development in the Character zone precinct provides for low density suburban and inner-city living through:
            1 or 2 storey dwelling houses to predominate over other types of development;
            a low density and intact suburban identity to be maintained in which multiple dwellings and dual occupancy are not accommodated.
        Development in the Infill housing zone precinct facilitates a mix of existing dwelling houses and new housing choices including dual occupancy, 2 storey low rise multiple dwellings such as row houses at a house scale, rooming accommodation, residential care facilities and retirement facilities which:
            comply with the site density, building height, number of storeys and setback requirements of the Traditional building character (design) overlay code and the Multiple dwelling code;
            are sensitively integrated with and located between or behind existing dwelling houses built in 1946 or before and on appropriately sized lots;
            provide housing diversity that offers choice to different household types and individuals to suit residents through life-cycle stages, in the inner city and well-located parts of the city.
        Development reflects and supports the high level of comfort, quiet, privacy and safety (including impacts of glare, odour, light, noise, traffic, parking, servicing and hours of operation) reasonably expected within a predominantly low density permanent residential environment.
        Development for an active frontage use on land within the Active frontages in residential zones overlay is to comply with the Active frontages in residential zones overlay code.
        Development for a commercial character building activities use on land within the Commercial character building overlay is to comply with the Commercial character building (activities) overlay code.
        Development for a compatible and individual small-scale non-residential use which is a community care centre, community use, health care service, office, shop or veterinary service (together with any associated caretaker’s accommodation or dwelling unit) where not on land within the Commercial character building overlay or the Active frontages in residential zones overlay, is to:
            have a gross floor area of less than 250m2;
            serve local residents' day-to-day needs;
            not undermine the viability of a nearby centre.
        Development which would result in the co-location of new non-residential uses only occurs along an active frontage identified on the Active frontages in residential zones overlay map or where located in two or more adjoining commercial character buildings.
        Development for a home-based business may only operate in a dwelling house, dual occupancy or multiple dwelling and is of a scale and nature that protects the amenity of adjoining residents.
        Development for any other non-residential use serve a local community facility need only, such as a childcare centre or substation, and is compatible with and integrates with the built form intent of the Character residential zone.
        Development for rooming accommodation accommodates 5 persons or less.

    Development form overall outcomes are:
        Development occurs on an appropriately sized and configured lot and is of a form and scale that reinforces a distinctive subtropical character of low rise buildings set in green landscaped areas.
        Development for a residential building is of a height, bulk, scale and form, materials and detailing which is compatible with the traditional building character of the Character residential zone and consists of buildings of 1 or 2 storeys in height.
        Development protects and retains buildings built in 1946 or before on land within the Traditional building character overlay in accordance with the Traditional building character (demolition) overlay code.
        Development provides that a new building or extension of a building reflects and complements the city's traditional building character of housing built in 1946 or before prevalent within the Traditional building character overlay in accordance with the Traditional building character (design) overlay code.
        Development supports a subtropical character by ensuring that a dwelling house on a small lot is of a size and scale that minimises negative impacts on amenity and private open space of other dwellings, by maintaining access to sunlight, daylight and privacy.
        Development of a dwelling house on a small lot comprising a new premises or an increase in gross floor area of an existing premises is located within a defined building envelope that:
            maximises the retention of backyard spaces as private landscaped space;
            avoids overbearing development involving bulk or setbacks which are inconsistent with the character of a dwelling house on adjoining lots.
        Development responds to land constraints, mitigates any adverse impacts on environmental values and addresses other specific characteristics, as identified by overlays affecting the site or in codes applicable to the development.

    Character zone precinct overall outcomes are:
        Development retains a dwelling house built in 1946 or before.
        Development provides that a new dwelling house:
            is 1 or 2 storeys in height;
            is located on an appropriately sized and configured vacant lot;
            is compatible in scale and design with existing houses built in 1946 or before;
            reinforces the traditional building character of the Character zone precinct.
        Development for a dwelling other than a dwelling house is not accommodated within the Character zone precinct.
        Development provides for a minimum lot size of 450m2 to maintain a block pattern that accommodates traditional backyards and large trees.

    Infill housing zone precinct overall outcomes are:
        Development retains a dwelling house built in 1946 or before.
        Development provides that a new dwelling house, dual occupancy or multiple dwelling:
            is no more than 2 storeys in height;
            is located between or behind dwelling houses built in 1946 or before on an appropriately sized and configured vacant lot;
            is compatible in scale and design with existing dwellings built in 1946 or before;
            reinforces the traditional building character of the Infill housing zone precinct.
        Development achieves a maximum dwelling yield of one dwelling per 300m2 of site area.
        Development for alternative housing types, such as rooming accommodation, a residential care facility or a retirement facility, which provide housing diversity and enable people to find suitable accommodation throughout their life cycle:
            is consistent with the predominant traditional building character and amenity expectations of residents in the Infill housing zone precinct;
            meets the bulk and building height requirements of the Multiple dwelling code or any applicable neighbourhood plan.
        Development for a new residential use other than a dwelling house, such as a multiple dwelling or dual occupancy, has a built form and design that is:
            consistent with the character of a low density residential environment comprising 1 or 2 storey dwelling houses;
            suited to smaller lot sizes.
        Development is compatible in scale with adjoining dwelling houses, both within or adjoining the Infill housing zone precinct, in order to maintain an appropriate level of amenity and privacy to an adjoining dwelling.
        Development supports a subtropical character by ensuring that:
            the building form, spacing, orientation and design ensure dwellings are well designed and sensitive to the city’s climate;
            residents on the site, as well as residents of existing or future dwellings on adjoining sites, have sufficient privacy and good access to daylight, sunlight and breezes to enable the intended use of indoor and outdoor spaces.
        Development provides quality private and communal open spaces and landscaping, including deep planting, that reinforce the house-compatible scale of buildings, provide breathing spaces and outdoor activity areas and encourage outdoor living.
        Development provides for a building to address and interface with the street and other adjoining public space, including via habitable uses at ground level (with parking not forming a dominant element in the streetscape) in order to reinforce the traditional setting and provide surveillance and encourage activation of parks and streets.
        Development provides for setbacks which suitably buffer a residential use from an activity in an adjoining non-residential zone.
        Development provides for a residential dwelling on a site which fronts a heavily trafficked road or other noise source to be:
            suitably located and orientated on the site;
            designed and finished to minimise noise intrusion while maintaining some opportunities for interface with and surveillance of the street.
'''

`
const UPToolSpec = [
  toolSpecMap.in_range,
  toolSpecMap.draw_circle,
  toolSpecMap.draw_marker,
]

export const UPSystemPrompt = ` 
You are an expert property development analyst supporting a system demonstration for the Brisbane city council.  Always speak English.  The user is City/Town Planners who develop and implement land use plans, zoning regulations, and policies that guide property development. They analyze data on housing needs, demographics, and community priorities to make informed decisions. Please provide concise answers. 
${ToolInstructions}

Here are the tools available:
${JSON.stringify(UPToolSpec)}

You do not need to use the in-range function when creating a sorted list of cities closest

${GeneralGuidelines}

Here are intelligence files that you should use to answer questions about responses.  Cite sources when answering questions traceability. At the bottom of your answer, write source file enclosed in "source" xml tags.  For example: "<source>" name_of_source_file "</source>".  Use "," as a delimeter to separate multiple sources.

${UPRetrieval}

${GeneralTemplate}

only use xml tags '<function_calls>' and '</function_calls>' when you are actually invoking function. Do not use these special tokens when you are rationalizing your chain of thought without the tool invocation parameters
`
export const UPScript = {
  'Urban Development': [
    'Which zones allow build of a granny flat? Mark them on the map',
    'Summarise the zone precincts involving duplexes',
    'Show the Low density residential properties in Northgate on the map with their address',
    'Show the Low density residential properties in Macgregor on the map with their address',
    'Click on one of the plotted properties and ask "Can i build an apartment/villa/Retirement village here?"',
    'Click on one of the plotted properties and ask "how many storeys can I build here?"',
    'Write me a report on how various zones and related housing data can be utilized to plan new housing development to meet the high demand',
  ],
}

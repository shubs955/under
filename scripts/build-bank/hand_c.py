# Hand-curated questions, part C: geography, architecture & engineering, science, space, everyday.
BLOCKS = []
def B(topic, sub, tmpl, unit, scale, rows, conf="h"):
    BLOCKS.append(dict(topic=topic, sub=sub, tmpl=tmpl, unit=unit, scale=scale, rows=rows, conf=conf))

B("Geography", "Mountains", "How tall is {}, in meters above sea level?", "meters", "log", """
Mount Everest|8849|1
K2|8611|2
Kangchenjunga|8586|3
Lhotse|8516|4
Makalu|8485|5
Cho Oyu|8188|5
Dhaulagiri I|8167|5
Manaslu|8163|5
Nanga Parbat|8126|4
Annapurna I|8091|4
Aconcagua|6961|3
Denali|6190|3
Mount Kilimanjaro|5895|2
Mount Elbrus|5642|3
Mont Blanc|4806|3|m
the Matterhorn|4478|3
Mount Fuji|3776|2
Mount Whitney|4421|3
Mount Rainier|4392|3
Mount Kosciuszko|2228|3
Puncak Jaya|4884|4
Mount Vinson|4892|4
Mount Kenya|5199|4
Mount Olympus (Greece)|2918|4
Ben Nevis|1345|3
Mount Vesuvius|1281|4
Mount St. Helens|2549|4
Table Mountain|1085|4
Pikes Peak|4302|4
Mount Washington (New Hampshire)|1917|4
the Zugspitze|2962|4
Mount Ararat|5137|4
Aoraki / Mount Cook|3724|4
Ojos del Salado|6893|5
Chimborazo|6263|4
Mauna Kea|4207|4
Mount Logan|5959|5
Half Dome (Yosemite)|2694|5
Snowdon (Yr Wyddfa)|1085|4
Mount Etna|3357|4|m
Mount Hood|3429|5
Grand Teton|4199|5
Mount Shasta|4322|5
Mount Toubkal|4167|5
Mount Erebus|3794|5
""")

B("Geography", "Rivers, lakes & falls", "{}", "", "log", """
How long is the Nile, in kilometers?|Nile length|6650|2|km|m
How long is the Amazon, in kilometers?|Amazon length|6400|2|km|m
How long is the Yangtze, in kilometers?|Yangtze length|6300|3|km|m
How long is the Danube, in kilometers?|Danube length|2850|3|km|m
How long is the River Thames, in kilometers?|Thames length|346|3|km
How long is the Volga, in kilometers?|Volga length|3530|4|km|m
How long is the Ganges, in kilometers?|Ganges length|2525|4|km|m
How long is the Congo River, in kilometers?|Congo length|4700|4|km|m
How long is the Yellow River, in kilometers?|Yellow River length|5464|4|km|m
How long is the Seine, in kilometers?|Seine length|777|4|km
How long is the Colorado River, in kilometers?|Colorado River length|2330|4|km|m
How long is the Murray River, in kilometers?|Murray length|2508|4|km
How large is the Caspian Sea, in square kilometers?|Caspian Sea area|371000|3|km²|m
How large is Lake Superior, in square kilometers?|Lake Superior area|82100|3|km²
How large is Lake Michigan, in square kilometers?|Lake Michigan area|58000|4|km²|m
How large is Lake Victoria, in square kilometers?|Lake Victoria area|59947|4|km²|m
How large is Lake Geneva, in square kilometers?|Lake Geneva area|580|5|km²
How deep is Lake Baikal at its deepest, in meters?|Lake Baikal depth|1642|3|meters
How deep is Lake Tahoe at its deepest, in meters?|Lake Tahoe depth|501|4|meters
How deep is Crater Lake at its deepest, in meters?|Crater Lake depth|594|4|meters
How deep is Loch Ness at its deepest, in meters?|Loch Ness depth|230|4|meters|m
At what elevation is Lake Titicaca's surface, in meters?|Lake Titicaca elevation|3812|3|meters
How far below sea level is the Dead Sea's surface, in meters (approximately, mid-2020s)?|Dead Sea depth|430|3|meters|m
How tall is Angel Falls, in meters?|Angel Falls height|979|3|meters
How tall is Victoria Falls, in meters?|Victoria Falls height|108|4|meters
How tall is Yosemite Falls (total drop), in meters?|Yosemite Falls height|739|4|meters
How tall is Niagara's Horseshoe Falls, in meters?|Horseshoe Falls height|57|3|meters|m
How deep is the Challenger Deep in the Mariana Trench, in meters?|Challenger Deep|10935|2|meters|m
How deep is the deepest point of the Atlantic, the Puerto Rico Trench, in meters?|Puerto Rico Trench|8376|5|meters|m
How deep is the Grand Canyon at its deepest, in meters?|Grand Canyon depth|1857|4|meters|m
How long is the Grand Canyon, in kilometers?|Grand Canyon length|446|4|km
How long is the Great Barrier Reef, in kilometers?|Great Barrier Reef length|2300|3|km|m
""")

B("Geography", "Islands & regions", "{}", "", "log", """
How large is Greenland, in square kilometers?|Greenland area|2166086|3|km²
How large is the island of New Guinea, in square kilometers?|New Guinea area|785753|4|km²
How large is Borneo, in square kilometers?|Borneo area|743330|4|km²
How large is Madagascar, in square kilometers?|Madagascar area|587041|3|km²
How large is the island of Great Britain, in square kilometers?|Great Britain area|209331|3|km²
How large is Honshu, Japan's main island, in square kilometers?|Honshu area|227960|5|km²
How large is Sumatra, in square kilometers?|Sumatra area|473481|5|km²
How large is the island of Ireland, in square kilometers?|Ireland (island) area|84421|4|km²
How large is Tasmania, in square kilometers?|Tasmania area|68401|4|km²
How large is Sicily, in square kilometers?|Sicily area|25711|4|km²
How large is the Big Island of Hawaii, in square kilometers?|Big Island area|10432|4|km²
How large is Manhattan's land area, in square kilometers?|Manhattan area|59|3|km²|m
How large is Bali, in square kilometers?|Bali area|5780|4|km²|m
How large is the Sahara Desert, in square kilometers?|Sahara area|9200000|3|km²|m
How large is the Gobi Desert, in square kilometers?|Gobi area|1295000|4|km²|m
How large is Antarctica, in square kilometers?|Antarctica area|14000000|3|km²|m
How large is the state of Texas, in square kilometers?|Texas area|695662|3|km²
How large is the state of Alaska, in square kilometers?|Alaska area|1717856|3|km²
How large is the state of California, in square kilometers?|California area|423967|3|km²
How large is Rhode Island, in square kilometers?|Rhode Island area|4001|4|km²
How large is Central Park, in square kilometers?|Central Park area|3.41|4|km²
How long is Earth's equator, in kilometers?|Equator length|40075|2|km
What is Earth's mean radius, in kilometers?|Earth's radius|6371|2|km
How many countries are in Africa (UN members)?|African countries|54|2|countries
How many member states does the United Nations have?|UN members|193|2|countries
How many time zones does Russia span?|Russia time zones|11|3|time zones
How many islands make up the Philippines (official count)?|Philippine islands|7641|4|islands
How many prefectures does Japan have?|Japan prefectures|47|3|prefectures
How many cantons does Switzerland have?|Swiss cantons|26|3|cantons
How many states does Germany have?|German states|16|3|states
How many states does India have?|Indian states|28|3|states
How many states does Brazil have (not counting the Federal District)?|Brazilian states|26|4|states
How many official languages does South Africa have?|South African languages|12|4|languages|m
How many living languages are spoken in the world, roughly?|World languages|7000|3|languages|m
""")

B("Geography", "City elevations", "At what elevation is {}, in meters above sea level?", "meters", "log", """
Denver|1609|2
La Paz, Bolivia|3640|3|m
Quito|2850|3|m
Mexico City|2240|3
Bogotá|2640|4
Addis Ababa|2355|4|m
Lhasa|3656|4|m
Cusco|3399|4|m
Johannesburg|1753|5|m
Nairobi|1795|5|m
Salt Lake City|1288|4|m
Kathmandu|1400|4|m
Madrid|667|4|m
""")

B("Architecture & engineering", "Heights", "How tall is {}, in meters?", "meters", "log", """
the Burj Khalifa|828|1
the Shanghai Tower|632|3
the Abraj Al-Bait Clock Tower in Mecca|601|4
the Lotte World Tower in Seoul|555|4
One World Trade Center (to the spire tip)|541|2
Taipei 101|508|3
each Petronas Tower|452|3
the Willis Tower (roof)|442|3
the Empire State Building (to the tip)|443|2
the Chrysler Building|319|3
the Eiffel Tower (with antennas)|330|2
the Tokyo Skytree|634|3
the CN Tower|553|2
the Space Needle|184|3
the Elizabeth Tower (Big Ben)|96|3
the Leaning Tower of Pisa (highest side)|56|3
the Statue of Liberty (ground to torch)|93|2
Christ the Redeemer (statue only, without pedestal)|30|3
the Great Pyramid of Giza as originally built|146|3|m
St. Peter's Basilica (to the top of the cross)|136|4
the Gateway Arch|192|3
the Washington Monument|169|3
the Golden Gate Bridge towers (above water)|227|4
the Shard in London|310|3
30 St Mary Axe (the Gherkin)|180|4
the Burj Al Arab|321|4
Cologne Cathedral|157|4
the Sydney Opera House (highest shell)|65|4|m
the Sydney Harbour Bridge (top of arch)|134|4
the Colosseum (outer wall)|48|4
the Arc de Triomphe in Paris|50|4
the Brandenburg Gate|26|5
the Statue of Unity in India|182|4
the Hoover Dam|221|4
the Three Gorges Dam|181|5
each face on Mount Rushmore|18|3
the Saturn V rocket|110.6|3
the Atomium in Brussels|102|5
the Tower of London's White Tower|27|5|m
""")

B("Architecture & engineering", "Lengths & capacities", "{}", "", "log", """
How long is the main span of the Golden Gate Bridge, in meters?|Golden Gate main span|1280|3|meters
How long is the Golden Gate Bridge end to end, in meters?|Golden Gate total length|2737|3|meters
How long is the main span of the Brooklyn Bridge, in meters?|Brooklyn Bridge span|486|4|meters
How long is the main span of Japan's Akashi Kaikyō Bridge, in meters?|Akashi Kaikyō span|1991|4|meters
How long is the main span of Turkey's 1915 Çanakkale Bridge, in meters?|Çanakkale span|2023|5|meters
How long is China's Danyang–Kunshan Grand Bridge, in kilometers?|Danyang–Kunshan length|164|4|km
How long is the Lake Pontchartrain Causeway, in kilometers?|Pontchartrain Causeway|38.4|4|km
How long is the Channel Tunnel, in kilometers?|Channel Tunnel length|50.45|3|km
How long is the Gotthard Base Tunnel, in kilometers?|Gotthard Base Tunnel|57.1|4|km
How long is Japan's Seikan Tunnel, in kilometers?|Seikan Tunnel|53.85|5|km
How long is the Panama Canal, in kilometers?|Panama Canal length|82|3|km
How long is the Suez Canal, in kilometers?|Suez Canal length|193|4|km
How long is the Great Wall of China in total, per China's 2012 survey, in kilometers?|Great Wall length|21196|3|km
How long was Hadrian's Wall, in kilometers?|Hadrian's Wall length|117|4|km
How long is the Trans-Siberian Railway (Moscow to Vladivostok), in kilometers?|Trans-Siberian length|9289|3|km
How long was the original Route 66, in kilometers?|Route 66 length|3940|4|km|m
How many people can Wembley Stadium seat?|Wembley capacity|90000|2|seats
How many spectators could the Colosseum hold, roughly?|Colosseum capacity|50000|3|spectators|m
How many floors does the Burj Khalifa have (above ground)?|Burj Khalifa floors|163|3|floors
How many floors does the Empire State Building have?|Empire State floors|102|3|floors
How many steps are there to the top of the Eiffel Tower?|Eiffel Tower steps|1665|4|steps|m
How many stairs are in the CN Tower stair climb?|CN Tower stairs|1776|5|steps|m
How many windows does the Empire State Building have?|Empire State windows|6514|5|windows|m
How many rooms does Buckingham Palace have?|Buckingham Palace rooms|775|4|rooms
How many rooms does the White House have?|White House rooms|132|4|rooms
How many rooms does the Palace of Versailles have?|Versailles rooms|2300|5|rooms|m
How many stations does the London Underground have?|Tube stations|272|3|stations|m|2025
How many stations does the New York City Subway have?|NYC subway stations|472|4|stations|m|2025
How many tons of steel are in the Eiffel Tower's metal structure?|Eiffel Tower iron|7300|4|tonnes|m
How many lanes does the Golden Gate Bridge have?|Golden Gate lanes|6|3|lanes
How much does the Statue of Liberty's copper skin weigh, in tonnes?|Statue of Liberty copper|27|5|tonnes|m
How long is the runway at Denver International's longest strip, in meters?|Denver longest runway|4877|5|meters
How many locks does the Panama Canal's original route have (sets in each direction)?|Panama Canal locks|3|4|lock sets
""")

B("Architecture & engineering", "Opening years", "In what year {}?", "year", "linear", """
did the Eiffel Tower open|Eiffel Tower opens|1889|2
was the Statue of Liberty dedicated|Statue of Liberty dedicated|1886|3
did the Golden Gate Bridge open|Golden Gate opens|1937|3
did the Brooklyn Bridge open|Brooklyn Bridge opens|1883|3
did the Empire State Building open|Empire State opens|1931|2
did the Sydney Opera House open|Sydney Opera House opens|1973|3
did the Burj Khalifa open|Burj Khalifa opens|2010|2
did the Panama Canal open|Panama Canal opens|1914|3
did the Channel Tunnel open|Channel Tunnel opens|1994|3
was the Hoover Dam completed|Hoover Dam completed|1936|4
did the Space Needle open|Space Needle opens|1962|4
did Big Ben's clock start keeping time|Big Ben clock|1859|4
did Tower Bridge open|Tower Bridge opens|1894|4
did the London Eye open|London Eye opens|2000|2
did the CN Tower open|CN Tower opens|1976|4
was the Pentagon completed|Pentagon completed|1943|4
was Mount Rushmore completed|Mount Rushmore completed|1941|3
was the Hollywood Sign erected|Hollywood Sign|1923|4
did Disneyland open|Disneyland opens|1955|2
did Walt Disney World open|Disney World opens|1971|3
did Disneyland Paris open|Disneyland Paris opens|1992|3
was the Louvre Pyramid completed|Louvre Pyramid|1989|4
did the Guggenheim Bilbao open|Guggenheim Bilbao|1997|4
did construction of the Sagrada Família begin|Sagrada Família begun|1882|4
did construction of Neuschwanstein Castle begin|Neuschwanstein begun|1869|5
did construction of the Leaning Tower of Pisa begin|Pisa tower begun|1173|4
did the Burj Al Arab open|Burj Al Arab opens|1999|4
were the Petronas Towers completed|Petronas Towers|1998|4
was the Willis (Sears) Tower completed|Sears Tower|1973|4
was the Chrysler Building completed|Chrysler Building|1930|3
was the Shanghai Tower completed|Shanghai Tower|2015|5
did Grand Central Terminal open|Grand Central|1913|4
was Times Square given its name|Times Square named|1904|4
was Christ the Redeemer completed|Christ the Redeemer|1931|3
was the Atomium built|Atomium|1958|4
was the Gateway Arch completed|Gateway Arch|1965|4
was the Lincoln Memorial dedicated|Lincoln Memorial|1922|4
was the Washington Monument completed|Washington Monument|1884|4
did construction of the White House begin|White House begun|1792|4
did the San Francisco–Oakland Bay Bridge open|Bay Bridge opens|1936|5
did the first London Underground line open|First Tube line|1863|3
did the New York City Subway open|NYC Subway opens|1904|4
did the Paris Métro open|Paris Métro opens|1900|4
did Japan's first Shinkansen bullet train line open|First Shinkansen|1964|3
""")

B("Science & nature", "Physics & chemistry", "{}", "", "log", """
What is the speed of light in a vacuum, in kilometers per second?|Speed of light|299792|2|km/s
What is the speed of sound in air at 20°C, in meters per second?|Speed of sound|343|2|m/s
What is the acceleration due to gravity at Earth's surface, in m/s²?|Earth's gravity|9.81|2|m/s²
At what speed does Earth orbit the Sun, in kilometers per second?|Earth's orbital speed|29.8|4|km/s
How fast does Earth's surface move at the equator, in km/h?|Equator rotation speed|1670|3|km/h
What is Earth's escape velocity, in kilometers per second?|Escape velocity|11.2|3|km/s
How many elements are on the periodic table?|Elements on the table|118|2|elements
What is the normal pH of human blood?|Blood pH|7.4|3|pH
At roughly what temperature does water boil on the summit of Everest, in °C?|Boiling point on Everest|70|4|°C|m
How many seconds does sunlight take to reach Earth, roughly?|Sunlight travel time|499|3|seconds|m
How old is Earth, in billions of years?|Age of Earth|4.54|3|billion years
How old is the universe, in billions of years?|Age of universe|13.8|2|billion years
What is the temperature at the Sun's surface, in °C, roughly?|Sun surface temperature|5500|3|°C|m
What is the temperature at the Sun's core, in millions of °C?|Sun core temperature|15|3|million °C|m
How many calories are in one gram of fat?|Calories per gram of fat|9|2|kcal
How many calories are in one gram of protein?|Calories per gram of protein|4|2|kcal
What is the density of seawater, in kg per cubic meter?|Seawater density|1025|4|kg/m³|m
What percentage of Earth's atmosphere is nitrogen?|Nitrogen in air|78|2|%
What percentage of Earth's atmosphere is oxygen?|Oxygen in air|21|1|%
What percentage of Earth's surface is covered by water?|Water on Earth's surface|71|2|%
What percentage of Earth's water is fresh water?|Fresh water share|2.5|3|%|m
What is the concentration of CO2 in the atmosphere, in parts per million (2024 average)?|Atmospheric CO2|423|3|ppm|m|2024
How many naturally occurring amino acids does the human genetic code use?|Amino acids in the code|20|3|amino acids
How many bases are in one codon?|Bases per codon|3|2|bases
How many protons does a gold atom have?|Gold atomic number|79|3|protons
How many protons does a uranium atom have?|Uranium atomic number|92|3|protons
What is the half-life of carbon-14, in years?|Carbon-14 half-life|5730|3|years
What is the half-life of uranium-238, in billions of years?|U-238 half-life|4.47|4|billion years
How many minutes is the half-life of a free neutron, roughly?|Free neutron half-life|10.2|5|minutes|m
What is the Mohs hardness of quartz?|Quartz hardness|7|3|Mohs
""")

B("Science & nature", "Physics temperatures", "{}", "", "linear", """
What is absolute zero, in °C?|Absolute zero|-273.15|2|°C
At what temperature are Celsius and Fahrenheit equal?|Celsius equals Fahrenheit|-40|3|°C
What is the coldest temperature ever recorded on Earth's surface, at Vostok Station, in °C?|Vostok record low|-89.2|3|°C
What is the hottest air temperature ever recorded on Earth, at Death Valley, in °C?|Death Valley record high|56.7|3|°C
What is the average surface temperature of Venus, in °C?|Venus surface temperature|465|3|°C
What is the average surface temperature of Mars, in °C, roughly?|Mars average temperature|-63|4|°C|m
At what temperature does liquid nitrogen boil, in °C?|Liquid nitrogen boils|-196|3|°C
At what temperature does dry ice sublimate, in °C?|Dry ice sublimates|-78.5|4|°C
At what temperature does seawater typically freeze, in °C?|Seawater freezes|-1.9|4|°C|m
At what temperature does table salt melt, in °C?|Salt melts|801|4|°C
What is the core temperature of a healthy adult human, in °F?|Body temperature °F|98.6|1|°F
""")

B("Science & nature", "Human body", "{}", "", "log", """
How many bones are in the adult human body?|Adult bones|206|1|bones
How many teeth does a full adult set have, including wisdom teeth?|Adult teeth|32|1|teeth
How many chromosomes do humans normally have?|Human chromosomes|46|1|chromosomes
How many bones are in the human hand and wrist?|Bones in a hand|27|3|bones
How many bones are in the human foot and ankle?|Bones in a foot|26|3|bones
How much does the average adult human brain weigh, in grams?|Brain mass|1400|3|grams|m
How many liters of blood does an average adult have?|Blood volume|5|2|liters|m
How many neurons are in the human brain, in billions?|Neurons in the brain|86|3|billion|m
How many base pairs are in the human genome, in billions?|Genome size|3.1|4|billion base pairs|m
How many protein-coding genes do humans have, roughly?|Human genes|20000|4|genes|m
How many hairs are on the average human scalp?|Scalp hairs|100000|3|hairs|m
How many baby teeth do children normally have?|Baby teeth|20|2|teeth
How many chambers does the human heart have?|Heart chambers|4|1|chambers
How long is the human small intestine, in meters, roughly?|Small intestine length|6|3|meters|m
How many taste buds does the average adult tongue have, roughly?|Taste buds|10000|4|taste buds|m
How many weeks does a typical full-term human pregnancy last?|Pregnancy length|40|1|weeks
How many vertebrae are in the human spine (adult, counting the fused sacrum and coccyx as one each)?|Vertebrae|26|4|vertebrae|m
""")

B("Science & nature", "Animals", "{}", "", "log", """
How long can a blue whale grow, in meters?|Blue whale length|30|2|meters|m
What is the top speed of a cheetah, in km/h?|Cheetah top speed|110|2|km/h|m
What is a peregrine falcon's top diving speed, in km/h?|Peregrine falcon dive|390|3|km/h|m
How long is an African elephant's pregnancy, in months?|Elephant pregnancy|22|3|months
How many hearts does an octopus have?|Octopus hearts|3|2|hearts
How many legs does a lobster have?|Lobster legs|10|2|legs
How many species of penguin are there, roughly?|Penguin species|18|4|species|m
How tall can an adult male giraffe grow, in meters?|Giraffe height|5.5|3|meters|m
How much does an ostrich egg weigh, in kilograms, roughly?|Ostrich egg weight|1.4|4|kg|m
How many eyes does a typical spider have?|Spider eyes|8|3|eyes
How long can a Greenland shark live, at minimum by the 2016 estimate, in years?|Greenland shark age|272|5|years|m
How fast can a hummingbird's heart beat, in beats per minute?|Hummingbird heart rate|1200|4|bpm|m
How many teeth does an adult dog have?|Dog teeth|42|3|teeth
How many teeth does an adult cat have?|Cat teeth|30|4|teeth
How many vertebrae are in a giraffe's neck?|Giraffe neck vertebrae|7|3|vertebrae
How heavy is an African elephant bull, in kilograms, typically?|Elephant weight|6000|3|kg|m
How much can an adult blue whale's heart weigh, in kilograms?|Blue whale heart|180|4|kg|m
How long is a Komodo dragon, in meters, at most?|Komodo dragon length|3|3|meters|m
How many known species of mammal are there, roughly?|Mammal species|6400|4|species|m
How many species of bird are there, roughly?|Bird species|11000|4|species|m
How many hours a day does a koala sleep, roughly?|Koala sleep|20|3|hours|m
How long does a housefly live, in days, typically?|Housefly lifespan|28|4|days|m
How fast can a sailfish swim, in km/h, by common estimates?|Sailfish speed|110|4|km/h|m
How many bees live in a strong honeybee colony in summer, roughly?|Bees in a hive|50000|4|bees|m
How many eggs can a queen honeybee lay in a day at peak?|Queen bee eggs|2000|4|eggs|m
How long is a giant squid, in meters, at most (credible records)?|Giant squid length|13|4|meters|m
How old was Jonathan the tortoise estimated to be in 2025, in years?|Jonathan the tortoise|193|4|years|m|2025
""")

B("Space", "Space numbers", "{}", "", "log", """
How far is the Moon from Earth on average, in kilometers?|Earth to Moon|384400|1|km
How far is the Sun from Earth on average, in millions of kilometers?|Earth to Sun|149.6|2|million km
What is the Moon's diameter, in kilometers?|Moon diameter|3474|3|km
What is Earth's diameter, in kilometers?|Earth diameter|12742|2|km
What is the Sun's diameter, in kilometers?|Sun diameter|1392700|4|km
What is Jupiter's diameter, in kilometers?|Jupiter diameter|139820|4|km
What is Mars's diameter, in kilometers?|Mars diameter|6779|4|km
What is Pluto's diameter, in kilometers?|Pluto diameter|2377|4|km
How many Earth days is a year on Mars?|Mars year|687|3|days
How many Earth days does one rotation of Venus take?|Venus day|243|4|days
How many Earth years does Neptune take to orbit the Sun?|Neptune's year|165|4|years
How many Earth years does Saturn take to orbit the Sun?|Saturn's year|29.5|4|years
How high does the International Space Station orbit, in kilometers?|ISS altitude|400|2|km|m
How fast does the ISS travel, in km/h?|ISS speed|28000|3|km/h|m
How much does the ISS weigh, in tonnes?|ISS mass|420|4|tonnes|m
How many people have walked on the Moon?|Moonwalkers|12|2|people
How long is a light-year, in trillions of kilometers?|Light-year|9.46|3|trillion km
How far is Proxima Centauri, in light-years?|Proxima Centauri distance|4.24|3|light-years
How far is the Andromeda Galaxy, in millions of light-years?|Andromeda distance|2.5|3|million light-years
How wide is the Milky Way, in light-years, roughly?|Milky Way diameter|100000|3|light-years|m
How tall is Olympus Mons, in kilometers?|Olympus Mons height|21.9|4|km|m
How long is Valles Marineris on Mars, in kilometers?|Valles Marineris length|4000|4|km|m
What percentage of Earth's gravity is the Moon's surface gravity?|Moon gravity|16.5|3|%
How many times more massive than Earth is the Sun?|Sun vs Earth mass|333000|4|times
How many times more massive than Earth is Jupiter?|Jupiter vs Earth mass|318|4|times
What is Earth's axial tilt, in degrees?|Earth's tilt|23.4|3|degrees
How many days does the Moon take to orbit Earth (sidereal)?|Moon's orbit|27.3|3|days
At what altitude do geostationary satellites orbit, in kilometers?|Geostationary altitude|35786|3|km
At what altitude is the Kármán line, the common edge of space, in kilometers?|Kármán line|100|2|km
How tall is a SpaceX Falcon 9, in meters?|Falcon 9 height|70|4|meters|m
How many Apollo missions landed humans on the Moon?|Apollo landings|6|2|missions
How many days did the Apollo 11 mission last?|Apollo 11 length|8|3|days
How far from Earth was Voyager 1 in 2025, in billions of kilometers?|Voyager 1 distance|25|4|billion km|m|2025
How many stars are in the Milky Way, in billions, by common estimates?|Stars in the Milky Way|200|3|billion stars|m
How many known moons did Saturn have in 2025?|Saturn's moons|274|4|moons|m|2025
How long does light take to travel from the Moon to Earth, in seconds?|Moonlight travel time|1.28|3|seconds
How wide are Saturn's main rings, in kilometers, roughly?|Saturn's ring span|282000|5|km|m
How many centimeters per year does the Moon drift away from Earth?|Moon recession|3.8|4|cm per year
""")

B("Space", "Space years", "In what year {}?", "year", "linear", """
was Voyager 1 launched|Voyager 1 launch|1977|3
was the Hubble Space Telescope launched|Hubble launch|1990|3
was the James Webb Space Telescope launched|JWST launch|2021|2
did Yuri Gagarin become the first human in space|Gagarin|1961|2
did the first spacewalk take place|First spacewalk|1965|4
did Valentina Tereshkova become the first woman in space|First woman in space|1963|3
did the Space Shuttle first launch|First Shuttle launch|1981|3
did the Space Shuttle fly its last mission|Last Shuttle mission|2011|3
did the Curiosity rover land on Mars|Curiosity lands|2012|3
did the Perseverance rover land on Mars|Perseverance lands|2021|3
will Halley's Comet next return to the inner solar system|Halley's next return|2061|3
did Halley's Comet last appear|Halley's last visit|1986|3
was the first crew launched to the International Space Station|First ISS crew|2000|3
did SpaceX first land an orbital rocket booster|First booster landing|2015|3
did New Horizons fly past Pluto|New Horizons at Pluto|2015|3
did Sputnik 2 carry Laika into orbit|Laika|1957|3
did Apollo 17, the last crewed Moon landing, take place|Apollo 17|1972|3
was the first image of a black hole released|Black hole image|2019|2
did Pluto lose its planet status|Pluto demoted|2006|2
did China first send a human into space|China's first astronaut|2003|4
did India's Chandrayaan-3 land near the Moon's south pole|Chandrayaan-3|2023|3
""")

B("Everyday & culture", "Everyday numbers", "{}", "", "log", """
How many keys are on a standard full-size US computer keyboard?|Keyboard keys|104|4|keys
How many milligrams of caffeine are in a single shot of espresso, roughly?|Espresso caffeine|63|4|mg|m
How many milligrams of caffeine are in an 8.4 oz can of Red Bull?|Red Bull caffeine|80|3|mg
How many calories are in a medium banana, roughly?|Banana calories|105|3|kcal|m
How many calories are in a can of Coca-Cola (12 oz / 355 ml)?|Coke calories|140|3|kcal
How many grams of sugar are in a 12 oz can of Coca-Cola?|Coke sugar|39|3|grams
How many teaspoons are in a tablespoon?|Teaspoons per tablespoon|3|2|teaspoons
How many sheets are in a ream of paper?|Ream of paper|500|2|sheets
How wide is a standard credit card, in millimeters?|Credit card width|85.6|3|mm
How thick is a standard credit card, in millimeters?|Credit card thickness|0.76|4|mm
How wide is a sheet of A4 paper, in millimeters?|A4 width|210|3|mm
How tall is a sheet of US Letter paper, in inches?|Letter paper height|11|1|inches
How heavy is a US nickel, in grams?|Nickel weight|5|3|grams
How heavy is a US penny made since 1982, in grams?|Penny weight|2.5|4|grams
How many ridges are on the edge of a US quarter?|Quarter ridges|119|5|ridges
How long does a standard AA battery measure, in millimeters?|AA battery length|50.5|4|mm
How many volts does a standard AA battery supply?|AA voltage|1.5|2|volts
What is the standard household voltage in the US?|US mains voltage|120|2|volts
What is the standard household voltage in the UK?|UK mains voltage|230|3|volts
How many liters of water does a standard modern US toilet use per flush (federal maximum)?|Toilet flush|6|3|liters
How many pounds does the average US adult male weigh, roughly (CDC)?|US male weight|200|3|pounds|m
How tall is the average US adult man, in centimeters (CDC)?|US male height|175|3|cm|m
How many McDonald's restaurants are there worldwide (end of 2024)?|McDonald's restaurants|43000|3|restaurants|m|2024
How many Starbucks stores are there worldwide (2025)?|Starbucks stores|40000|3|stores|m|2025
How many pieces are in a standard Monopoly game's set of houses?|Monopoly houses|32|4|houses
How much money does each player start with in standard US Monopoly, in dollars?|Monopoly starting cash|1500|3|dollars
How many properties (streets, railroads, utilities) are on a standard Monopoly board?|Monopoly properties|28|4|properties
How many tiles are in a standard mahjong set (without flowers)?|Mahjong tiles|136|4|tiles
How many spaces are on a standard roulette wheel in the US (with 0 and 00)?|American roulette pockets|38|3|pockets
How many cards are in a standard tarot deck?|Tarot deck|78|4|cards
How many emoji were in the Unicode standard as of Emoji 15.1, roughly?|Emoji count|3782|4|emoji|m|2023
How many words are in the Oxford English Dictionary's current entries (roughly)?|OED entries|500000|4|entries|m
How many characters long can a standard SMS text be?|SMS length|160|3|characters
How many characters was the original limit of a tweet?|Original tweet limit|140|1|characters
How many people live on Earth, in billions (2025)?|World population|8.2|2|billion|m|2025
How many countries use the euro as their official currency (2026)?|Eurozone members|21|3|countries|m|2026
How many official languages does the European Union have?|EU languages|24|3|languages
How many stars are on the flag of the European Union?|EU flag stars|12|2|stars
How many stripes are on the US flag?|US flag stripes|13|1|stripes
How many points does the maple leaf on Canada's flag have?|Maple leaf points|11|4|points
How many rings are on the Olympic flag?|Olympic rings|5|1|rings
""")

B("Everyday & culture", "Food & drink", "{}", "", "log", """
How many Scoville heat units does a Carolina Reaper average, roughly?|Carolina Reaper heat|1640000|4|SHU|m
How many Scoville heat units is a typical jalapeño, at the top of its range?|Jalapeño heat|8000|4|SHU|m
How many grapes go into a standard 750 ml bottle of wine, roughly?|Grapes per bottle|600|4|grapes|m
How many calories are in a Big Mac (US)?|Big Mac calories|590|3|kcal|m|2025
How many cups of coffee do Americans drink per day, on average among coffee drinkers?|US coffee per day|3|3|cups|m
How many varieties of apple are grown worldwide, roughly?|Apple varieties|7500|4|varieties|m
How many kilograms of cheese does the average French person eat per year?|French cheese per person|26|4|kg|m
How many hot dogs did Joey Chestnut eat to set the Nathan's contest record in 2021?|Chestnut hot dog record|76|3|hot dogs
How much does a standard US gallon of milk weigh, in pounds?|Gallon of milk|8.6|3|pounds
How many liters of milk does a Holstein cow produce per day, on average in the US?|Holstein milk|33|4|liters|m
How many kernels are on an average ear of corn?|Kernels per ear|800|4|kernels|m
How many seeds are on the outside of an average strawberry?|Strawberry seeds|200|4|seeds|m
""")

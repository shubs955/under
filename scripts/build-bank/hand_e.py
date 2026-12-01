# Hand-curated questions, part E: more variety in thinner topics.
BLOCKS = []
def B(topic, sub, rows):
    BLOCKS.append(dict(topic=topic, sub=sub, tmpl="{}", unit="", scale="log", rows=rows, conf="h"))

B("Architecture & engineering", "Structures & machines", """
How tall is the Great Sphinx of Giza, in meters?|Sphinx height|20|3|meters
How long is the Great Sphinx of Giza, in meters?|Sphinx length|73|4|meters
How tall is Stonehenge's tallest standing stone above ground, in meters, roughly?|Stonehenge tallest stone|7|4|meters|m
How tall is the Parthenon, in meters, roughly?|Parthenon height|14|5|meters|m
How long is the Golden Gate Bridge's main cable, in meters, roughly?|Golden Gate cable|2332|5|meters|m
How long is the London Eye's diameter, in meters?|London Eye diameter|120|3|meters
How many capsules does the London Eye have?|London Eye capsules|32|3|capsules
How tall is the Ain Dubai observation wheel, in meters?|Ain Dubai height|250|4|meters
How long is the world's longest commercial flight route, Singapore to New York JFK, in kilometers, roughly?|Longest flight|15350|4|km|m
How long is a Boeing 747-400, in meters?|747-400 length|70.6|4|meters
What is the wingspan of an Airbus A380, in meters?|A380 wingspan|79.8|4|meters
How many passengers can an Airbus A380 carry in an all-economy layout (certified maximum)?|A380 max passengers|853|4|passengers
What was Concorde's cruising speed, in km/h, roughly?|Concorde cruise speed|2180|4|km/h|m
How long was the Titanic, in meters?|Titanic length|269|3|meters
How long is the Icon of the Seas, the largest cruise ship (2024), in meters?|Icon of the Seas length|365|4|meters|m
How long is a Nimitz-class aircraft carrier, in meters?|Nimitz carrier length|333|4|meters
How long is a Shinkansen N700 trainset (16 cars), in meters?|N700 trainset length|405|5|meters|m
What is the top operating speed of the Shanghai Maglev, in km/h?|Shanghai Maglev speed|431|4|km/h
What is the rail speed record set by a French TGV in 2007, in km/h?|TGV speed record|574.8|4|km/h
What is the record speed of a conventional wheeled land vehicle, ThrustSSC, in km/h?|ThrustSSC record|1228|4|km/h
How many people work in the Pentagon, roughly?|Pentagon workforce|26000|4|people|m
How many miles of corridors does the Pentagon have?|Pentagon corridors|17.5|5|miles
How many acres does Disneyland Resort's original park, Disneyland, cover, roughly?|Disneyland acreage|85|5|acres|m
How many cubic meters of concrete are in the Hoover Dam, in millions, roughly?|Hoover Dam concrete|2.5|4|million m³|m
How long is the Hoover Dam's crest, in meters?|Hoover Dam length|379|5|meters
How many elevators does the Burj Khalifa have?|Burj Khalifa elevators|57|5|elevators|m
How fast do the Burj Khalifa's elevators travel, in meters per second?|Burj Khalifa elevator speed|10|5|m/s|m
How tall is the tallest roller coaster, Kingda Ka (now closed), in meters?|Kingda Ka height|139|4|meters
What is the top speed of Formula Rossa, the fastest roller coaster, in km/h?|Formula Rossa speed|240|4|km/h
""")

B("Everyday & culture", "World & daily life", """
How many babies are born worldwide each day, roughly?|Births per day|365000|4|babies|m
How many airline flights are in the air worldwide on a typical day, roughly?|Daily flights|100000|4|flights|m
How many passengers passed through Atlanta's Hartsfield-Jackson airport in 2024, in millions?|Atlanta airport passengers|108|4|million|m|2024
How many cars are there in the world, roughly, in billions?|Cars in the world|1.5|3|billion|m
How many smartphones are in use worldwide, roughly, in billions?|Smartphones in use|4.7|4|billion|m
How many emails are sent worldwide each day, roughly, in billions?|Daily emails|360|4|billion|m
How many hours of video are uploaded to YouTube every minute, by the commonly cited figure?|YouTube uploads|500|3|hours|m
How many Google searches happen per day, roughly, in billions?|Google searches per day|8.5|4|billion|m
How many people visit the Eiffel Tower each year, roughly, in millions?|Eiffel Tower visitors|6|3|million|m
How many people visit the Great Wall of China each year, roughly, in millions?|Great Wall visitors|10|4|million|m
How many languages has the Harry Potter series been translated into, roughly?|Harry Potter translations|85|4|languages|m
How many copies have the Harry Potter books sold, in millions, roughly?|Harry Potter sales|600|3|million|m
How many LEGO bricks has the company said it makes per year, in billions, roughly?|LEGO bricks per year|110|5|billion|m
How many LEGO bricks are there for every person on Earth, by the commonly quoted figure?|LEGO bricks per person|80|4|bricks|m
How many cups of tea do people in the UK drink per day, in millions, roughly?|UK tea per day|100|4|million cups|m
How many Rubik's Cubes have been sold, in millions, roughly?|Rubik's Cubes sold|500|4|million|m
What is the Rubik's Cube world record single solve (3x3), in seconds (2025)?|Rubik's Cube record|3.05|4|seconds|m|2025
How many digits of pi did the 2024 record calculation reach, in trillions?|Pi digits record|202|5|trillion|m|2024
How many subscribers did MrBeast's main YouTube channel have in mid-2025, in millions?|MrBeast subscribers|400|3|million|m|2025
How many monthly active users did Facebook report for 2024, in billions?|Facebook users|3|3|billion|m|2024
How many paid subscribers did Netflix have at the end of 2024, in millions?|Netflix subscribers|302|3|million|m|2024
How many apps were on Apple's App Store in 2024, in millions, roughly?|App Store apps|1.9|4|million|m|2024
How many Wikipedia articles are there in English, in millions (2025)?|English Wikipedia articles|7|3|million|m|2025
""")

B("Books & art", "More art & literature", """
What did Leonardo's Salvator Mundi sell for in 2017, in millions of dollars?|Salvator Mundi price|450.3|2|$ million
What did Warhol's Shot Sage Blue Marilyn sell for in 2022, in millions of dollars?|Shot Sage Blue Marilyn price|195|3|$ million
What did Beeple's NFT "Everydays" sell for in 2021, in millions of dollars?|Beeple NFT price|69.3|3|$ million
What did a version of Munch's The Scream sell for in 2012, in millions of dollars?|The Scream auction|119.9|4|$ million
What did Picasso's Les Femmes d'Alger (Version O) sell for in 2015, in millions of dollars?|Les Femmes d'Alger price|179.4|4|$ million
How many visitors did the Louvre have in 2024, in millions?|Louvre visitors|8.7|3|million|m|2024
How wide is Leonardo's The Last Supper, in meters?|The Last Supper width|8.8|4|meters
How wide is Picasso's Guernica, in meters?|Guernica width|7.77|4|meters
How wide is Rembrandt's The Night Watch, in meters?|The Night Watch width|4.37|5|meters
How many Hercule Poirot novels did Agatha Christie write?|Poirot novels|33|4|novels|m
How many books has Agatha Christie sold, in billions, roughly?|Christie sales|2|3|billion|m
How many words are in Moby-Dick, roughly?|Words in Moby-Dick|206000|4|words|m
How many paintings did Van Gogh sell in his lifetime, by the common account?|Van Gogh sales|1|3|paintings|m
How many letters did Van Gogh write that survive, roughly?|Van Gogh letters|820|5|letters|m
How many poems are in Petrarch's Canzoniere?|Canzoniere poems|366|5|poems
How many lines long is Homer's Iliad, roughly?|Iliad lines|15693|4|lines|m
How many cantos are in Dante's Divine Comedy?|Divine Comedy cantos|100|4|cantos
How many tales are in Chaucer's Canterbury Tales (including fragments)?|Canterbury Tales|24|4|tales
How many Pulitzer Prize for Fiction winners did John Updike have?|Updike Pulitzers|2|4|prizes
How many characters are in War and Peace, roughly?|War and Peace characters|580|5|characters|m
How many pages long is the first edition of Ulysses, roughly?|Ulysses pages|732|5|pages|m
How many novels did Jane Austen complete?|Austen novels|6|2|novels
How many novels did Charles Dickens complete?|Dickens novels|14|4|novels|m
How many plays did Shakespeare write, by the most common count?|Shakespeare plays|37|3|plays|m
""")

B("History", "More history numbers", """
How many people lived in ancient Rome at its peak, roughly, in millions?|Ancient Rome population|1|3|million|m
How long is the Appian Way's original route from Rome to Brindisi, in kilometers, roughly?|Appian Way length|560|5|km|m
How many years did it take to build Notre-Dame de Paris, roughly?|Notre-Dame build time|182|4|years|m
How many years did it take to build the Taj Mahal, roughly?|Taj Mahal build time|22|4|years|m
How many workers built the Taj Mahal, roughly?|Taj Mahal workers|20000|4|workers|m
How many people died building the Panama Canal (US era and French era), roughly?|Panama Canal deaths|25000|4|people|m
How many men served in Napoleon's Grande Armée when it invaded Russia, roughly?|Grande Armée size|600000|4|men|m
How many days did Napoleon's Hundred Days actually last?|Hundred Days length|111|4|days|m
How many people died in the eruption of Krakatoa in 1883, roughly?|Krakatoa deaths|36000|4|people|m
How many people died in the Great Chicago Fire of 1871, roughly?|Chicago Fire deaths|300|4|people|m
How many buildings were destroyed in the Great Fire of London, roughly?|London fire houses|13200|4|houses|m
How many people were officially recorded as dying in the Great Fire of London?|London fire deaths|6|4|people|m
How many emperors ruled the Qing dynasty?|Qing emperors|12|5|emperors
How many popes have there been, roughly (as of 2025)?|Number of popes|267|4|popes|m|2025
How many kilometers long is the Silk Road network usually said to be, roughly?|Silk Road length|6400|4|km|m
How many people did the Black Death kill in Europe, in millions, by common estimates?|Black Death deaths|25|4|million|m
How many ships did the Royal Navy have at Trafalgar?|Trafalgar British ships|27|5|ships
How many countries signed the Treaty of Versailles?|Versailles signatories|32|5|countries|m
How many days did the Battle of Stalingrad last, roughly?|Stalingrad length|200|4|days|m
How many men did Hannibal take across the Alps, roughly?|Hannibal's army|40000|5|men|m
How many elephants did Hannibal set out with to cross the Alps, roughly?|Hannibal's elephants|37|4|elephants|m
How many prisoners escaped in the Great Escape from Stalag Luft III?|Great Escape escapees|76|4|men
""")

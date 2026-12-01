# Hand-curated questions, part D: more number questions (non-year) to balance the bank.
BLOCKS = []
def B(topic, sub, rows):
    BLOCKS.append(dict(topic=topic, sub=sub, tmpl="{}", unit="", scale="log", rows=rows, conf="h"))

B("Business & tech", "Deals & prices", """
How much did Facebook pay for Instagram in 2012, in billions of dollars?|Instagram deal|1|2|$ billion
How much did Facebook pay for WhatsApp, in billions of dollars?|WhatsApp deal|19|3|$ billion
How much did Google pay for YouTube, in billions of dollars?|YouTube deal|1.65|3|$ billion
How much did Microsoft pay for LinkedIn, in billions of dollars?|LinkedIn deal|26.2|3|$ billion
How much did Elon Musk pay to buy Twitter, in billions of dollars?|Twitter deal|44|2|$ billion
How much did Microsoft pay for Activision Blizzard, in billions of dollars?|Activision deal|68.7|3|$ billion
How much did Amazon pay for Whole Foods, in billions of dollars?|Whole Foods deal|13.7|3|$ billion
How much did Disney pay for Pixar, in billions of dollars?|Pixar deal|7.4|4|$ billion
How much did Disney pay for Marvel, in billions of dollars?|Marvel deal|4|3|$ billion
How much did Disney pay for Lucasfilm, in billions of dollars?|Lucasfilm deal|4.05|3|$ billion
How much did Microsoft pay for GitHub, in billions of dollars?|GitHub deal|7.5|3|$ billion
How much did Microsoft pay for Skype, in billions of dollars?|Skype deal|8.5|4|$ billion
How much did Salesforce pay for Slack, in billions of dollars?|Slack deal|27.7|4|$ billion
How much did IBM pay for Red Hat, in billions of dollars?|Red Hat deal|34|4|$ billion
How much did Apple pay for Beats, in billions of dollars?|Beats deal|3|3|$ billion
How much did Google pay for Motorola Mobility, in billions of dollars?|Motorola Mobility deal|12.5|4|$ billion
How much did Google pay for Nest, in billions of dollars?|Nest deal|3.2|4|$ billion
How much did Amazon pay for Twitch, in millions of dollars?|Twitch deal|970|4|$ million
How much did Amazon pay for MGM, in billions of dollars?|MGM deal|8.45|4|$ billion
How much did Facebook pay for Oculus, in billions of dollars?|Oculus deal|2|3|$ billion
How much did eBay pay for PayPal, in billions of dollars?|PayPal deal|1.5|4|$ billion
How much did Yahoo pay for Tumblr, in billions of dollars?|Tumblr deal|1.1|4|$ billion
How much did Microsoft pay for Mojang (Minecraft), in billions of dollars?|Mojang deal|2.5|3|$ billion
How much did SoftBank pay for Arm in 2016, in billions of dollars?|Arm deal|32|4|$ billion
How much did AT&T pay for Time Warner, in billions of dollars?|Time Warner deal|85|4|$ billion
How much did InBev pay for Anheuser-Busch, in billions of dollars?|Anheuser-Busch deal|52|4|$ billion
How much did Disney pay for most of 21st Century Fox, in billions of dollars?|Fox deal|71.3|4|$ billion
What was Facebook's IPO price per share, in dollars?|Facebook IPO price|38|3|$
What was Google's IPO price per share, in dollars?|Google IPO price|85|3|$
What was Amazon's IPO price per share, in dollars?|Amazon IPO price|18|4|$
What was Apple's IPO price per share, in dollars?|Apple IPO price|22|4|$
What was Microsoft's IPO price per share, in dollars?|Microsoft IPO price|21|4|$
What was Tesla's IPO price per share, in dollars?|Tesla IPO price|17|4|$
How much did Alibaba raise in its 2014 IPO, in billions of dollars?|Alibaba IPO|25|4|$ billion|m
What did the original 4GB iPhone cost at launch, in dollars?|Original iPhone price|499|2|$
What did the original Apple Macintosh cost in 1984, in dollars?|Macintosh price|2495|4|$
What did the Apple I computer sell for in 1976, in dollars?|Apple I price|666.66|3|$
What did the Ford Model T cost when introduced in 1908, in dollars?|Model T price|850|4|$
What did the first iPod cost, in dollars?|First iPod price|399|4|$
How many bitcoins did Laszlo Hanyecz pay for two pizzas in 2010?|Bitcoin pizza|10000|2|bitcoins
How many bitcoins will ever exist?|Bitcoin supply cap|21000000|2|bitcoins
How many cents did a bottle of Coca-Cola cost for about 70 years, from 1886 to 1959?|Coke's nickel price|5|3|cents
How much did a McDonald's hamburger cost when Ray Kroc opened his first franchise in 1955, in cents?|1955 hamburger price|15|4|cents
How many transistors were on the Intel 4004 chip?|Intel 4004 transistors|2300|4|transistors
How many megabytes did a 3.5-inch high-density floppy disk hold?|Floppy disk capacity|1.44|2|MB
How many kilobytes of memory did the Apollo Guidance Computer's RAM hold?|Apollo computer RAM|4|4|KB|m
How many pixels wide was the original iPhone's screen?|Original iPhone screen width|320|4|pixels
How many pixels wide is a 4K UHD display?|4K width|3840|3|pixels
How many frames per second is standard cinema film?|Film frame rate|24|2|fps
""")

B("Space", "More space numbers", """
How many astronauts flew on Apollo 11?|Apollo 11 crew|3|1|astronauts
How many minutes did Yuri Gagarin's first spaceflight last?|Gagarin's flight|108|3|minutes
How many Space Shuttle orbiters flew in space?|Shuttle orbiters|5|3|orbiters
How many Space Shuttle missions were flown in total?|Shuttle missions|135|3|missions
How many kilograms of Moon rock did the Apollo missions bring back?|Apollo Moon rocks|382|4|kg
How fast is Voyager 1 moving relative to the Sun, in km/s?|Voyager 1 speed|17|4|km/s
What is the diameter of the James Webb Space Telescope's primary mirror, in meters?|JWST mirror|6.5|3|meters
How many hexagonal segments make up JWST's primary mirror?|JWST mirror segments|18|3|segments
What is the diameter of the Hubble Space Telescope's primary mirror, in meters?|Hubble mirror|2.4|3|meters
What is Venus's diameter, in kilometers?|Venus diameter|12104|4|km
What is Mercury's diameter, in kilometers?|Mercury diameter|4879|5|km
What is Saturn's diameter, in kilometers?|Saturn diameter|116460|5|km
What is Uranus's diameter, in kilometers?|Uranus diameter|50724|5|km
What is Neptune's diameter, in kilometers?|Neptune diameter|49244|5|km
How many Earth years does Jupiter take to orbit the Sun?|Jupiter's year|11.86|3|years
How many Earth days is a year on Mercury?|Mercury's year|88|3|days
How many Earth days is a year on Venus?|Venus's year|225|4|days
How many hours long is a day on Mars?|Mars day|24.6|3|hours
How many hours long is a day on Jupiter?|Jupiter day|9.9|4|hours
What is Uranus's axial tilt, in degrees?|Uranus tilt|98|4|degrees
How old is the Sun, in billions of years?|Age of the Sun|4.6|3|billion years
How many planets in our solar system have rings?|Ringed planets|4|2|planets
How many dwarf planets does the IAU officially recognize?|Dwarf planets|5|3|dwarf planets
How many constellations does the IAU officially recognize?|Constellations|88|3|constellations
How far is Sirius from Earth, in light-years?|Sirius distance|8.6|4|light-years
What is the diameter of Saturn's moon Titan, in kilometers?|Titan diameter|5150|5|km
What is the diameter of Jupiter's moon Ganymede, in kilometers?|Ganymede diameter|5268|5|km
What is the Moon's mass as a percentage of Earth's mass?|Moon's mass|1.2|4|%
How many Earths could fit inside the Sun by volume, roughly?|Earths in the Sun|1300000|3|Earths|m
How many Earth days does a full day-night cycle on the Moon take?|Lunar day|29.5|3|days
How long is a Space Shuttle orbiter, in meters?|Shuttle length|37.2|4|meters
How long is the ISS end to end along its truss, in meters?|ISS length|109|4|meters|m
At what altitude does the Hubble Space Telescope orbit, in kilometers?|Hubble altitude|540|4|km|m
At what altitude do GPS satellites orbit, in kilometers?|GPS altitude|20200|4|km
How many operational satellites make up the core GPS constellation?|GPS satellites|24|3|satellites
What speed is needed to stay in low Earth orbit, in km/s?|Orbital speed|7.8|3|km/s
How tall is SpaceX's Starship with its Super Heavy booster, in meters?|Starship height|121|4|meters|m|2025
How far is Mars from Earth at its closest possible approach, in millions of kilometers?|Mars closest approach|54.6|4|million km|m
How many moons does Mars have?|Mars's moons|2|2|moons
How many Galilean moons does Jupiter have?|Galilean moons|4|1|moons
How many people were aboard the Space Shuttle Challenger on its final flight?|Challenger crew|7|3|crew
How many days did Valeri Polyakov spend on his record single spaceflight?|Longest single spaceflight|437|4|days
""")

B("Everyday & culture", "Words & games", """
How many words are in War and Peace (English translation), roughly?|Words in War and Peace|587000|4|words|m
How many words are in Harry Potter and the Philosopher's Stone?|Words in Philosopher's Stone|76944|4|words|m
How many words are in The Great Gatsby, roughly?|Words in Gatsby|47000|4|words|m
How many words are in the original, unamended US Constitution?|Words in the Constitution|4543|4|words|m
How many words are in the Gettysburg Address (Bliss copy)?|Gettysburg Address words|272|3|words|m
How many verses are in the King James Bible?|KJV verses|31102|4|verses
How many chapters are in the Bible?|Bible chapters|1189|4|chapters
How many Pokémon were in the original Red and Blue games?|Original Pokémon|151|2|Pokémon
How many spaces are around a standard Monopoly board?|Monopoly spaces|40|3|spaces
How many possible first moves does White have in chess?|Chess opening moves|20|3|moves
How many times has a sheet of paper been folded in half, by the record set by Britney Gallivan?|Paper folding record|12|4|folds
How many colors are in a traditional rainbow?|Rainbow colors|7|1|colors
How many squares does a Scrabble board have?|Scrabble board squares|225|4|squares
How many tracks are on Michael Jackson's Thriller album?|Thriller tracks|9|3|tracks
How many tracks are on Abbey Road?|Abbey Road tracks|17|4|tracks
How many members does BTS have?|BTS members|7|2|members
How many Spice Girls were there?|Spice Girls|5|1|members
How many seasons of Friends were made?|Friends seasons|10|1|seasons
How many seasons of Seinfeld were made?|Seinfeld seasons|9|3|seasons
How many Chronicles of Narnia books are there?|Narnia books|7|2|books
How many Sherlock Holmes stories did Conan Doyle write (the canon)?|Sherlock Holmes stories|60|3|stories
How many Discworld novels did Terry Pratchett write?|Discworld novels|41|4|novels
How many plays are in Shakespeare's First Folio?|First Folio plays|36|4|plays
How many pages did the first UK edition of Harry Potter and the Philosopher's Stone have?|Philosopher's Stone pages|223|4|pages
How long is the Bayeux Tapestry, in meters?|Bayeux Tapestry length|68|4|meters|m
How many paintings did Van Gogh make, roughly?|Van Gogh paintings|900|3|paintings|m
How many Wonders of the Ancient World were there?|Ancient wonders|7|1|wonders
How long is a standard 40-foot shipping container, in feet?|Shipping container|40|1|feet
How tall is a standard US interior door, in inches?|Door height|80|3|inches
How heavy is a London Good Delivery gold bar, in troy ounces, roughly?|Gold bar weight|400|4|troy oz
What is the diameter of a standard CD, in millimeters?|CD diameter|120|3|mm
How long is an unsharpened standard pencil, in centimeters?|Pencil length|19|4|cm|m
How many hotel rooms does Las Vegas have, roughly?|Las Vegas hotel rooms|150000|4|rooms|m
""")

B("Sports", "More sports numbers", """
How many minutes does a regulation soccer match last?|Soccer match length|90|1|minutes
How many stages does the Tour de France usually have?|Tour stages|21|3|stages
How many players are on a cricket team?|Cricket team|11|1|players
How far is the penalty spot from the goal line in soccer, in meters?|Penalty spot distance|11|3|meters
How many sports were on the Paris 2024 Olympic program?|Paris 2024 sports|32|4|sports
How many teams are in the NFL?|NFL teams|32|2|teams
How many teams are in the NBA?|NBA teams|30|2|teams
How many teams are in Major League Baseball?|MLB teams|30|2|teams
How many clubs play in the Premier League?|Premier League clubs|20|2|clubs
How many teams qualified for the 2026 FIFA World Cup?|2026 World Cup teams|48|2|teams
How tall is the FIFA World Cup trophy, in centimeters?|World Cup trophy height|36.8|4|cm
How many double stitches are on an MLB baseball?|Baseball stitches|108|3|stitches
How many laps is the Indianapolis 500?|Indy 500 laps|200|3|laps
How many laps is the Monaco Grand Prix?|Monaco GP laps|78|4|laps
How many laps is the Daytona 500?|Daytona 500 laps|200|3|laps
What was Neymar's 2017 transfer fee to PSG, in millions of euros?|Neymar's transfer fee|222|2|€ million
How many goals did Lionel Messi score in calendar year 2012?|Messi's 2012 goals|91|3|goals
How many World Cups did Pelé win?|Pelé's World Cups|3|2|World Cups
How many Ballon d'Or awards did Cristiano Ronaldo win?|Ronaldo's Ballons d'Or|5|2|awards
How many Super Bowls did Tom Brady win?|Brady's Super Bowls|7|2|Super Bowls
How many NBA championships did Michael Jordan win?|Jordan's titles|6|1|titles
How many NBA championships did Bill Russell win as a player?|Bill Russell's titles|11|3|titles
How many points did Kobe Bryant score in his NBA career (regular season)?|Kobe's career points|33643|4|points
How many points did Kobe Bryant score in his record single game?|Kobe's 81|81|3|points
How many professional fights did Floyd Mayweather Jr. win (undefeated record)?|Mayweather wins|50|2|wins
How many gold medals did Mark Spitz win at the 1972 Olympics?|Spitz's 1972 golds|7|3|golds
How many Olympic gold medals did Carl Lewis win?|Carl Lewis golds|9|4|golds
How many major championships did Jack Nicklaus win?|Nicklaus majors|18|3|majors
How many major championships has Tiger Woods won?|Tiger's majors|15|3|majors
How many horses have won the US Triple Crown (through 2025)?|Triple Crown winners|13|4|horses|m|2025
How many minutes did the longest tennis match, Isner vs Mahut at Wimbledon 2010, last?|Isner–Mahut duration|665|4|minutes
How many games were played in the fifth set of Isner vs Mahut?|Isner–Mahut fifth set|138|4|games
What is the circumference of a regulation basketball (size 7), in centimeters, roughly?|Basketball circumference|75|4|cm|m
What is the diameter of a tennis ball, in centimeters, roughly?|Tennis ball diameter|6.7|4|cm|m
What is the speed of the fastest recorded official men's tennis serve, by John Isner in 2016, in km/h?|Isner's serve record|253|4|km/h|m
How many points is a touchdown worth (before the extra point)?|Touchdown points|6|1|points
How many yards long is a full NFL kickoff from the 35 to the far goal line?|Kickoff distance|65|4|yards
How long is a cricket test match scheduled to last at most, in days?|Test match length|5|2|days
How many runs is the highest individual Test innings, by Brian Lara?|Lara's 400|400|4|runs
""")

B("Music", "More music numbers", """
How many symphonies did Mahler complete?|Mahler symphonies|9|4|symphonies
How old was Mozart when he died?|Mozart's age at death|35|3|years
How long is "Stairway to Heaven", in minutes, roughly?|Stairway length|8|3|minutes
How long is the single version of "Hey Jude", in minutes, roughly?|Hey Jude length|7|3|minutes
How many Grammy Awards did Michael Jackson win?|MJ Grammys|13|4|Grammys
How many notes are in a chromatic octave?|Notes in an octave|12|2|notes
How many lines are on a standard music staff?|Staff lines|5|1|lines
What frequency is concert A (A4), in hertz?|Concert A|440|2|Hz
What is the frequency of the highest note on a standard piano, in hertz?|Highest piano note|4186|4|Hz
What is the frequency of the lowest note on a standard piano, in hertz?|Lowest piano note|27.5|4|Hz
How many children did J.S. Bach have?|Bach's children|20|3|children
How many people attended Woodstock in 1969, roughly?|Woodstock attendance|400000|3|people|m
How many copies has Thriller sold, by common estimates, in millions?|Thriller sales|70|3|million copies|m
How many number-one singles did Elvis Presley have on the Billboard Hot 100?|Elvis number ones|18|4|singles|m
How many operas did Mozart write, roughly?|Mozart operas|22|5|operas|m
How many piano sonatas did Beethoven write (numbered)?|Beethoven piano sonatas|32|4|sonatas
How many Köchel-catalog works did Mozart write, by the original numbering?|Köchel numbers|626|5|works
How many strings does a standard ukulele have?|Ukulele strings|4|1|strings
How many members did the Wu-Tang Clan have originally?|Wu-Tang members|9|3|members
""")

B("Film & TV", "Box office & awards", """
What was Titanic's production budget, in millions of dollars?|Titanic budget|200|3|$ million
What is Avatar's worldwide gross, in billions of dollars?|Avatar gross|2.92|3|$ billion|m|2025
What is Avengers: Endgame's worldwide gross, in billions of dollars?|Endgame gross|2.8|3|$ billion|m
How many films are in the main Star Wars saga?|Star Wars saga films|9|2|films
How many Marvel Cinematic Universe films were released up to and including Avengers: Endgame?|MCU films through Endgame|22|3|films
How many Eon James Bond films were released through No Time to Die?|Bond films|25|3|films
How many Oscar nominations has Meryl Streep received?|Streep nominations|21|3|nominations
How many acting Oscars did Katharine Hepburn win?|Hepburn Oscars|4|3|Oscars
How many acting Oscars did Jack Nicholson win?|Nicholson Oscars|3|3|Oscars
What was Jurassic Park's production budget, in millions of dollars?|Jurassic Park budget|63|4|$ million|m
What was The Blair Witch Project's original budget, in thousands of dollars, roughly?|Blair Witch budget|60|4|$ thousand|m
How tall are the letters of the Hollywood Sign, in meters?|Hollywood Sign letters|13.7|4|meters
How many competitive Oscar categories were there at the 2025 ceremony?|Oscar categories|23|4|categories|m|2025
How many Academy Awards did The Lord of the Rings: The Return of the King win?|Return of the King Oscars|11|3|Oscars
How many Oscars did Walt Disney win in competitive categories?|Disney's competitive Oscars|22|4|Oscars|m
How many Best Picture nominees are there each year since 2022?|Best Picture nominees|10|3|films
""")

B("History", "History numbers", """
How many wives did Henry VIII have?|Henry VIII's wives|6|1|wives
How many passengers sailed on the Mayflower?|Mayflower passengers|102|3|passengers
How many people died in the sinking of the Titanic, roughly?|Titanic deaths|1500|2|people|m
How many lifeboats did the Titanic carry?|Titanic lifeboats|20|3|lifeboats
How many Allied troops landed on D-Day, roughly?|D-Day troops|156000|3|troops|m
How many years did the Hundred Years' War actually last?|Hundred Years' War length|116|3|years
How many people signed the Declaration of Independence?|Declaration signers|56|3|signers
How many amendments does the US Constitution have?|Constitutional amendments|27|2|amendments
How many US presidents have been assassinated?|Assassinated presidents|4|2|presidents
How many years did Queen Victoria reign?|Victoria's reign|63|3|years
How many years did Elizabeth II reign?|Elizabeth II's reign|70|2|years
How many years did Louis XIV reign?|Louis XIV's reign|72|4|years
How long was the Berlin Wall, in kilometers?|Berlin Wall length|155|4|km
How many days did the Siege of Leningrad last?|Leningrad siege|872|4|days
How many people died in the 1918 flu pandemic, in millions, by common estimates?|1918 flu deaths|50|3|million|m
How many ships were in the Spanish Armada, roughly?|Armada ships|130|4|ships|m
How many countries were founding members of the United Nations?|UN founding members|51|3|countries
How many countries were founding members of NATO?|NATO founders|12|3|countries
How many member states does the European Union have (2026)?|EU members|27|2|countries|h|2026
How many countries founded the European Economic Community?|EEC founders|6|3|countries
How many terracotta warriors are estimated to be in the Xi'an pits?|Terracotta warriors|8000|3|warriors|m
How many stone blocks make up the Great Pyramid, in millions, roughly?|Great Pyramid blocks|2.3|3|million|m
How many days did it take to build the Empire State Building, roughly?|Empire State build time|410|4|days|m
How many people attended the 1963 March on Washington, roughly?|March on Washington|250000|3|people|m
How many soldiers were evacuated from Dunkirk in 1940, roughly?|Dunkirk evacuation|338000|3|soldiers|m
How many days did the Cuban Missile Crisis last?|Cuban Missile Crisis length|13|2|days
How many minutes did the Anglo-Zanzibar War, the shortest war on record, last, roughly?|Anglo-Zanzibar War|38|3|minutes|m
How many years did the Ming dynasty rule China?|Ming dynasty|276|5|years
How tall was the Colossus of Rhodes, in meters, roughly?|Colossus of Rhodes|33|4|meters|m
How many marchers set out with Gandhi on the Salt March?|Salt March marchers|78|4|marchers
How many original colonies formed the United States?|Original colonies|13|1|colonies
How many people lived in the city of London in 1801, by the first census, roughly?|London 1801|1000000|4|people|m
How many US soldiers died in the Vietnam War?|US Vietnam deaths|58220|3|soldiers|m
How many seconds did the Wright Flyer's first flight last?|Wright Flyer first flight|12|3|seconds
""")

B("Science & nature", "More science numbers", """
How tall is Hyperion, the tallest known living tree, in meters?|Hyperion height|116|3|meters|m
How old is the bristlecone pine Methuselah, in years, roughly (2025)?|Methuselah tree|4857|4|years|m|2025
How wide can a Rafflesia arnoldii flower grow, in centimeters?|Rafflesia width|100|3|cm|m
How many neurons does an octopus have, in millions?|Octopus neurons|500|4|million|m
What is carbon's atomic number?|Carbon atomic number|6|2|protons
What is iron's atomic number?|Iron atomic number|26|3|protons
What is oxygen's atomic number?|Oxygen atomic number|8|2|protons
What is silver's atomic number?|Silver atomic number|47|4|protons
How deep is the Kola Superdeep Borehole, the deepest hole ever drilled, in kilometers?|Kola Superdeep Borehole|12.26|3|km
What is the magnitude of the largest earthquake ever recorded (Chile, 1960)?|Largest earthquake|9.5|2|magnitude
What is the minimum wind speed of a Category 5 hurricane, in km/h?|Category 5 threshold|252|4|km/h
How many named storms formed in the record 2020 Atlantic hurricane season?|2020 named storms|30|4|storms
How tall was the 1958 Lituya Bay megatsunami's wave run-up, in meters?|Lituya Bay wave|524|4|meters
How hot can a lightning bolt get, in °C, roughly?|Lightning temperature|30000|3|°C|m
How many lightning flashes occur on Earth each second, roughly?|Lightning per second|44|4|flashes|m
How much salt is in a liter of seawater, in grams, on average?|Seawater salinity|35|3|grams
How many cells are in the human body, in trillions, by recent estimates?|Human cells|37|3|trillion|m
How hot is Earth's inner core, in °C, roughly?|Inner core temperature|5400|3|°C|m
What is the volume of Earth's oceans, in millions of cubic kilometers?|Ocean volume|1335|4|million km³|m
How tall is the tallest known cactus species, the saguaro, at maximum, in meters?|Saguaro height|21|4|meters|m
How many species of insect have been described, roughly, in millions?|Described insects|1|4|million|m
How far can a blue whale's call travel, in kilometers, by common estimates?|Whale call distance|1600|5|km|m
How long is an adult human's total length of blood vessels, in kilometers, by the common estimate?|Blood vessel length|100000|4|km|m
How many breaths does a resting adult take per minute, typically?|Breaths per minute|14|3|breaths|m
How long does a red blood cell live, in days?|Red blood cell life|120|3|days
How many kilometers per hour can a nerve signal travel at most, roughly?|Nerve signal speed|430|5|km/h|m
How many teeth does a great white shark have at one time, roughly?|Great white teeth|300|4|teeth|m
What is the longest recorded emperor penguin dive, in minutes?|Emperor penguin dive|27|5|minutes|m
How long is the longest recorded snake, a reticulated python, in meters?|Longest snake|10|4|meters|m
How many eggs can a sea turtle lay in a single nest, roughly?|Sea turtle clutch|110|4|eggs|m
""")

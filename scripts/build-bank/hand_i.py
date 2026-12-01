# Trivia part I: more crisp trivia across film, TV, games, pop culture and sports.
BLOCKS = []
def B(topic, sub, rows):
    BLOCKS.append(dict(topic=topic, sub=sub, tmpl="{}", unit="", scale="log", rows=rows, conf="h"))

B("Film & TV", "Stage & screen numbers", """
How many Oscar nominations did Titanic receive?|Titanic nominations|14|4|nominations
How many Oscar nominations did La La Land receive?|La La Land nominations|14|4|nominations
How many times did Billy Crystal host the Oscars?|Billy Crystal hosting|9|4|times
How many times did Bob Hope host the Oscars?|Bob Hope hosting|19|4|times
How many films are in the MCU's Phase One?|MCU Phase One|6|3|films
How many films make up the MCU's Infinity Saga?|Infinity Saga films|23|3|films
How many Harry Potter films did David Yates direct?|Yates's Potter films|4|4|films
How many Tony Awards did Hamilton win?|Hamilton Tonys|11|3|Tonys
How many Tony nominations did Hamilton receive, the record?|Hamilton nominations|16|4|nominations
How many Tony Awards did The Producers win, the record?|The Producers Tonys|12|4|Tonys
How many Broadway performances did The Phantom of the Opera give before closing in 2023?|Phantom performances|13981|4|performances
How many Emmys did Schitt's Creek win in 2020, a comedy record?|Schitt's Creek sweep|9|4|Emmys
In Lost, what flight number was Oceanic flight?|Oceanic flight|815|3|flight number
In Lost, how many minutes does the hatch countdown run before the button must be pushed?|Hatch countdown|108|3|minutes
In Breaking Bad, what is the purity of Walter White's meth, in percent?|Heisenberg's purity|99.1|3|%
In The Simpsons, what sector number does Homer work in (Sector _G)?|Homer's sector|7|2|sector
In Futurama, how many years is Fry frozen?|Fry frozen|1000|2|years
In Stranger Things, what is Eleven's number?|Eleven|11|1|number
In The Big Bang Theory, what is Sheldon Cooper's stated IQ?|Sheldon's IQ|187|3|IQ
In Halo, what is Master Chief's Spartan number?|Master Chief|117|2|number
How many episodes are in The Queen's Gambit?|Queen's Gambit episodes|7|3|episodes
How many episodes are in Adolescence (2025)?|Adolescence episodes|4|3|episodes
How many episodes are in Baby Reindeer?|Baby Reindeer episodes|7|4|episodes
How many episodes are in Normal People?|Normal People episodes|12|4|episodes
How many episodes of Fleabag were made?|Fleabag episodes|12|4|episodes
How many episodes are in the original Planet Earth (2006)?|Planet Earth episodes|11|4|episodes
How much were each of the six Friends stars paid per episode in the final two seasons, in millions of dollars?|Friends salaries|1|3|$ million
How many seasons of Keeping Up with the Kardashians were made?|KUWTK seasons|20|3|seasons
How many seasons of The Ellen DeGeneres Show were made?|Ellen seasons|19|3|seasons
How many years did Johnny Carson host The Tonight Show?|Carson's Tonight Show|30|3|years
""")

B("Video games", "More game trivia", """
How many members are in a Pokémon region's Elite Four?|Elite Four|4|2|members
How many legendary birds are in the original Pokémon games?|Legendary birds|3|2|birds
What is the maximum level a Pokémon can reach?|Max Pokémon level|100|1|level
What is the maximum IV for a single stat (Gen 3 onward)?|Max IV|31|4|IV
What is the maximum total EVs a Pokémon can have (Gen 3 onward)?|Max total EVs|510|5|EVs
How many moves can a Pokémon know at once?|Moves per Pokémon|4|1|moves
How many worlds are in Super Mario Bros. 3 (not counting Warp Zone)?|SMB3 worlds|8|3|worlds
How many obsidian blocks are needed for a minimal Nether portal frame in Minecraft?|Nether portal obsidian|10|4|blocks
What is the highest experience level an enchanting table offers in Minecraft?|Enchanting table max|30|3|levels
How many dots (not counting power pellets) are in the original Pac-Man maze?|Pac-Man dots|240|4|dots
How many points is the fourth ghost worth when eaten in a row in Pac-Man?|Fourth ghost points|1600|3|points
How many aliens are in each wave of Space Invaders?|Space Invaders wave|55|4|aliens
How many playable characters are in Mario Kart 64?|Mario Kart 64 roster|8|3|racers
How many cups are in the base game of Mario Kart 8?|Mario Kart 8 cups|8|4|cups
What is the maximum number of hearts Link can have in Breath of the Wild?|BOTW max hearts|30|4|hearts
How many heroes did Overwatch launch with in 2016?|Overwatch launch heroes|21|4|heroes
How many champions did League of Legends launch with?|LoL launch champions|40|4|champions
How many agents did Valorant launch with?|Valorant launch agents|11|4|agents
How many teams can you join in Pokémon Go?|Pokémon Go teams|3|1|teams
How many parts is the Final Fantasy VII remake project planned to have?|FF7 Remake parts|3|3|parts
How many weeks... skip|x|0|9|x
""")

B("Video games", "Game settings", """
In what year is Grand Theft Auto: San Andreas set?|San Andreas setting|1992|4|year
In what year is Grand Theft Auto: Vice City set?|Vice City setting|1986|4|year
In what year is Fallout 3 set?|Fallout 3 setting|2277|4|year
In what year is Fallout 4's main story set?|Fallout 4 setting|2287|4|year
In what year is the original BioShock set?|BioShock setting|1960|4|year
In what year is Red Dead Redemption 2 set (its main story)?|RDR2 setting|1899|3|year
In what year is the original Assassin's Creed's historical story set?|Assassin's Creed setting|1191|4|year
""")

B("Pop culture", "Bands & books", """
How many members were in the Village People?|Village People|6|3|members
How many members were in Queen's classic lineup?|Queen members|4|1|members
How many founding members did the Beach Boys have?|Beach Boys founders|5|3|members
How many members were in Fleetwood Mac's classic Rumours lineup?|Fleetwood Mac lineup|5|3|members
How many members are in Coldplay?|Coldplay members|4|2|members
How many members are in U2?|U2 members|4|2|members
How many members are in Slipknot's classic lineup (by jumpsuit numbers)?|Slipknot numbers|9|3|members
How many Jonas Brothers are in the band?|Jonas Brothers|3|1|brothers
How many weeks did Thriller spend at number one on the Billboard 200?|Thriller at No. 1|37|4|weeks
How many weeks did Adele's 21 spend at number one on the Billboard 200?|21 at No. 1|24|4|weeks
How many number-one albums did The Beatles have on the Billboard 200?|Beatles No. 1 albums|19|4|albums
How many Disney resort destinations with theme parks are there worldwide?|Disney resorts|6|3|resorts
How many Disney theme parks are there worldwide?|Disney theme parks|12|4|parks
How many books are in the main Twilight series?|Twilight novels|4|2|books
How many books are in the original Percy Jackson and the Olympians series?|Percy Jackson books|5|3|books
How many A Song of Ice and Fire novels have been published (through 2025)?|ASOIAF novels|5|2|novels
How many books are in the Hunger Games series, including prequels (through 2025)?|Hunger Games books|5|3|books
How many books were in R.L. Stine's original Goosebumps series?|Goosebumps books|62|4|books
How many different words does Green Eggs and Ham use?|Green Eggs and Ham words|50|3|words
How many different words does The Cat in the Hat use?|Cat in the Hat words|236|4|words
How many Ballon d'Or awards has Lionel Messi won?|Messi's Ballons d'Or|8|2|awards
""")

B("Sports", "More sports numbers", """
How many FIFA World Cups were held through 2022?|World Cups through 2022|22|3|tournaments
What number Olympiad were the Paris 2024 Summer Games?|Paris Olympiad number|33|3|Olympiad
How many medal events were held at Paris 2024?|Paris 2024 events|329|4|events
How many laps of a standard track is a 10,000m race?|10,000m laps|25|2|laps
How many water jumps are in an Olympic 3000m steeplechase?|Steeplechase water jumps|7|5|water jumps
How many clubs can a golfer carry in their bag under the rules?|Golf club limit|14|2|clubs
How many players are on a Gaelic football team?|Gaelic football team|15|3|players
How many players are on a men's field lacrosse team on the field?|Lacrosse team|10|4|players
How many overs per side are in a T20 cricket match?|T20 overs|20|2|overs
How many overs per side are in a one-day international?|ODI overs|50|2|overs
How many players per team are on the field in Ultimate?|Ultimate team|7|3|players
How many pockets are on a pool table?|Pool table pockets|6|1|pockets
How many red balls are used in snooker?|Snooker reds|15|3|balls
How many points is the black ball worth in snooker?|Snooker black|7|2|points
How many Super Bowls did Bill Belichick win as a head coach?|Belichick Super Bowls|6|3|Super Bowls
How many NBA titles did Phil Jackson win as a head coach?|Phil Jackson titles|11|3|titles
How many NBA titles did Gregg Popovich win?|Popovich titles|5|3|titles
How many goals did Lionel Messi score for Barcelona in all competitions?|Messi's Barcelona goals|672|4|goals
How many Premier League goals did Alan Shearer score, the record?|Shearer's record|260|3|goals
How many Champions League titles has Cristiano Ronaldo won?|Ronaldo's Champions Leagues|5|3|titles
How tall is Yao Ming, in centimeters?|Yao Ming's height|229|3|cm
How tall was Manute Bol, in centimeters?|Manute Bol's height|231|5|cm
How tall is Usain Bolt, in centimeters?|Bolt's height|195|3|cm
How tall was Muggsy Bogues, the shortest NBA player ever, in centimeters?|Muggsy Bogues's height|160|4|cm
By how many strokes did Tiger Woods win the 2000 US Open?|Tiger's 2000 US Open margin|15|3|strokes
By how many strokes did Tiger Woods win the 1997 Masters?|Tiger's 1997 margin|12|3|strokes
How many consecutive cuts did Tiger Woods make, the PGA Tour record?|Tiger's cut streak|142|4|cuts
How many golds did Michael Phelps win at Athens 2004?|Phelps Athens golds|6|3|golds
How many Olympic medals did Simone Biles win at Paris 2024?|Biles Paris medals|4|3|medals
How many consecutive Wimbledon titles did Björn Borg win?|Borg's Wimbledon streak|5|3|titles
""")

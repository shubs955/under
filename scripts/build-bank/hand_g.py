# Trivia part G: video games and pop culture.
BLOCKS = []
def B(topic, sub, rows, tmpl=None):
    if tmpl:
        BLOCKS.append(dict(topic=topic, sub=sub, tmpl=tmpl, unit="year", scale="linear", rows=rows, conf="h"))
    else:
        BLOCKS.append(dict(topic=topic, sub=sub, tmpl="{}", unit="", scale="log", rows=rows, conf="h"))

B("Video games", "Game trivia", """
How many Pokémon types are there (since Generation VI)?|Pokémon types|18|3|types
How many gym badges do you need to enter the Pokémon League?|Gym badges|8|1|badges
How many Pokémon can you carry in your party?|Party size|6|1|Pokémon
How many Eeveelutions are there?|Eeveelutions|8|3|evolutions
What is Pikachu's National Pokédex number?|Pikachu's number|25|2|Pokédex number
What is Mewtwo's National Pokédex number?|Mewtwo's number|150|2|Pokédex number
How many cards were in the original Pokémon Trading Card Game Base Set?|Pokémon Base Set|102|3|cards
What did Logan Paul pay for a PSA 10 Pikachu Illustrator card in 2021, in millions of dollars?|Pikachu Illustrator price|5.275|3|$ million
What is the maximum stack size for most items in Minecraft?|Minecraft stack size|64|1|items
How many real-time minutes is one full Minecraft day?|Minecraft day length|20|2|minutes
How many hearts of health does a Minecraft player have?|Minecraft hearts|10|1|hearts
How many different tetrominoes are there in Tetris?|Tetrominoes|7|2|pieces
How many lines does a "Tetris" clear at once?|A Tetris|4|1|lines
How many ghosts chase Pac-Man?|Pac-Man ghosts|4|1|ghosts
What is the maximum possible score in the original Pac-Man?|Perfect Pac-Man score|3333360|4|points
On what level does the original Pac-Man kill screen appear?|Pac-Man kill screen|256|3|level
How many worlds are in the original Super Mario Bros.?|Super Mario Bros. worlds|8|2|worlds
How many Power Stars are in Super Mario 64?|Super Mario 64 stars|120|2|stars
How many shrines are in The Legend of Zelda: Breath of the Wild (base game)?|BOTW shrines|120|3|shrines
How many Korok seeds are in Breath of the Wild?|Korok seeds|900|3|seeds
How many shrines are in Tears of the Kingdom?|TOTK shrines|152|4|shrines
How many Gold Skulltulas are in Ocarina of Time?|Gold Skulltulas|100|4|Skulltulas
How many pieces make up the Triforce?|Triforce pieces|3|1|pieces
How many Chaos Emeralds are there in Sonic games?|Chaos Emeralds|7|2|emeralds
How many rings does Sonic need to collect for an extra life?|Rings for a life|100|2|rings
How many numbered mainline Final Fantasy games are there through Final Fantasy XVI?|Final Fantasy mainline games|16|3|games
How many playable characters were in the original Street Fighter II?|Street Fighter II roster|8|4|fighters
How many playable characters were in the original Mortal Kombat?|Mortal Kombat roster|7|4|fighters
How many players drop into a standard Fortnite Battle Royale match?|Fortnite match size|100|1|players
What is the maximum number of players in an Among Us lobby?|Among Us lobby|15|3|players
How many players are on each team in League of Legends?|League team size|5|1|players
How many players are on each team in a standard Rocket League match?|Rocket League team size|3|2|players
How many players are on each team in Overwatch 2?|Overwatch 2 team size|5|2|players
How large was The International 2021 Dota 2 prize pool, in millions of dollars?|TI 2021 prize pool|40|4|$ million|m
How much did Bugha win at the 2019 Fortnite World Cup, in millions of dollars?|Bugha's winnings|3|3|$ million
How many tracks are in Mario Kart 8 Deluxe with the full Booster Course Pass?|Mario Kart 8 Deluxe tracks|96|4|tracks
How many racers are in a standard Mario Kart 8 race?|Mario Kart 8 racers|12|2|racers
How many racers are in a standard Mario Kart World race?|Mario Kart World racers|24|3|racers
How many playable characters were in the original Super Smash Bros. (N64)?|Smash 64 roster|12|4|fighters
How many copies did Wii Sports sell, in millions?|Wii Sports sales|82.9|3|million|m
How many playable races are in the original StarCraft?|StarCraft races|3|2|races
What was World of Warcraft's peak subscriber count, in millions?|WoW peak subscribers|12|3|million|m
How many needs (motives) do Sims have in The Sims (2000)?|Sims needs|8|4|needs
How many Simoleons does a new family start with in The Sims (2000)?|Sims starting funds|20000|4|Simoleons
How many bits was the NES?|NES bits|8|1|bits
How many bits was the Super Nintendo?|SNES bits|16|1|bits
How many pixels wide is the original Game Boy screen?|Game Boy screen width|160|4|pixels
What did the original PlayStation cost at its US launch, in dollars?|PlayStation launch price|299|3|$
What did the PlayStation 5 (disc edition) cost at launch in the US, in dollars?|PS5 launch price|499|2|$
What did the Nintendo Switch cost at launch in the US, in dollars?|Switch launch price|299.99|3|$
What did the original Game Boy cost at its US launch, in dollars?|Game Boy launch price|89.99|4|$
What did the original Xbox cost at launch in the US, in dollars?|Xbox launch price|299|4|$
What did the Nintendo Switch 2 cost at launch in the US, in dollars?|Switch 2 launch price|449.99|3|$
How many PlayStation 2 consoles were sold, in millions?|PS2 sales|160|3|million|m
How many Nintendo DS consoles were sold, in millions?|DS sales|154|4|million|m
How many NES consoles were sold, in millions?|NES sales|61.9|4|million
How many Wii consoles were sold, in millions?|Wii sales|101.6|4|million
How many original PlayStation consoles were sold, in millions?|PS1 sales|102.5|4|million
How many Game Boy and Game Boy Color units were sold, in millions?|Game Boy sales|118.7|4|million
How many copies did the original Super Mario Bros. sell, in millions?|Super Mario Bros. sales|40.24|4|million|m
How many Gamerscore points could a standard Xbox 360 retail game award at launch?|Gamerscore per game|1000|3|Gamerscore
How many Pokémon were in the second generation games, Gold and Silver (new ones)?|Gen 2 new Pokémon|100|3|Pokémon
How many Pokémon were in the National Pokédex after Pokémon Scarlet and Violet's DLC?|Pokédex size|1025|3|Pokémon
How many Ender Dragon eggs exist in a Minecraft world?|Dragon eggs|1|3|eggs
How many blocks high is the Minecraft world from bedrock to build limit, since version 1.18?|Minecraft world height|384|4|blocks
How many villagers can Animal Crossing: New Horizons island hold at once?|ACNH villagers|10|3|villagers
How many pieces of the Master Sword's... no|x|0|9|x
How many Grand Theft Auto V copies had been sold by 2025, in millions?|GTA V sales|215|3|million|m|2025
How many copies has Minecraft sold, in millions (2025)?|Minecraft sales|350|3|million|m|2025
How many copies has Tetris sold on mobile and console combined... skip|x|0|9|x
How many hours long is the main story of Elden Ring, by HowLongToBeat's average, roughly?|Elden Ring main story|60|4|hours|m|2025
How many ending variations does Undertale have, broadly (routes)?|Undertale routes|3|4|routes
How many lives does a player start with in the original Super Mario Bros.?|Mario starting lives|3|2|lives
How many coins do you need for an extra life in Super Mario Bros.?|Coins for a life|100|1|coins
How many hits does it take to beat Bowser in Super Mario 64's final fight (throws)?|Bowser throws|3|3|throws
""")

B("Video games", "Game release years", tmpl="In what year was {} first released?", rows="""
Pong|1972|3
Space Invaders|1978|3
Donkey Kong (arcade)|1981|3
The Legend of Zelda (in Japan)|1986|3
Final Fantasy (the first game)|1987|4
SimCity|1989|4
Sonic the Hedgehog|1991|2
Street Fighter II|1991|3
Mortal Kombat|1992|3
Doom|1993|3
Myst|1993|4
Super Mario 64|1996|2
Diablo|1996|4
Grand Theft Auto (the first game)|1997|3
Fallout (the first game)|1997|4
Half-Life|1998|3
StarCraft|1998|3
Metal Gear Solid|1998|4
Halo: Combat Evolved|2001|2
Call of Duty (the first game)|2003|3
Guitar Hero|2005|3
Roblox|2006|3
Wii Sports|2006|2
Portal|2007|3
BioShock|2007|4
League of Legends|2009|3
Angry Birds|2009|2
Minecraft (full release)|2011|2
The Elder Scrolls V: Skyrim|2011|2
Candy Crush Saga|2012|3
The Last of Us|2013|2
Overwatch|2016|3
Stardew Valley|2016|3
Hollow Knight|2017|4
Red Dead Redemption 2|2018|2
Among Us|2018|3
Animal Crossing: New Horizons|2020|1
Elden Ring|2022|2
Baldur's Gate 3|2023|2
The Legend of Zelda: Breath of the Wild|2017|2
""")

B("Pop culture", "Pop culture numbers", """
How many members did One Direction have at its debut?|One Direction members|5|1|members
How many Backstreet Boys are there?|Backstreet Boys|5|1|members
How many members did NSYNC have?|NSYNC members|5|2|members
How many members are in Blackpink?|Blackpink members|4|1|members
How many members are in Twice?|Twice members|9|3|members
How many members are in Seventeen?|Seventeen members|13|3|members
How many shows did Taylor Swift play on the Eras Tour?|Eras Tour shows|149|3|shows
How much did the Eras Tour gross, in billions of dollars?|Eras Tour gross|2.08|3|$ billion
How many Album of the Year Grammys has Taylor Swift won?|Swift's Album of the Year wins|4|2|awards|h|2025
How many Grammy Awards has Adele won?|Adele Grammys|16|4|Grammys|h|2025
How many Billboard Hot 100 number-one singles has Mariah Carey had?|Mariah's number ones|19|3|singles
How many Billboard Hot 100 number-one singles has Rihanna had?|Rihanna's number ones|14|4|singles
How many weeks is the record for a song at number one on the Billboard Hot 100?|Longest Hot 100 run|19|3|weeks|h|2025
How many copies has Bing Crosby's "White Christmas" sold, in millions, by common estimates?|White Christmas sales|50|3|million|m
How many copies did Elton John's "Candle in the Wind 1997" sell, in millions?|Candle in the Wind 1997 sales|33|4|million|m
How old was Taylor Swift when her debut album came out?|Swift's debut age|16|3|years
How old was Billie Eilish when she won Album of the Year?|Eilish's Album of the Year age|18|3|years
How many views did "Gangnam Style" become the first video to reach on YouTube, in billions?|Gangnam milestone|1|2|billion views
How long is "Me at the zoo", the first YouTube video, in seconds?|First YouTube video length|19|2|seconds
How long could the first TikTok videos be, in seconds?|Original TikTok limit|15|2|seconds
How long was a Vine video, in seconds?|Vine length|6|1|seconds
What is the character limit of a standard post on X (formerly Twitter)?|Post character limit|280|1|characters
How much did the ALS Ice Bucket Challenge raise for the ALS Association, in millions of dollars?|Ice Bucket Challenge|115|3|$ million
How many guesses do you get in Wordle?|Wordle guesses|6|1|guesses
How many letters are in the NYT Spelling Bee puzzle?|Spelling Bee letters|7|2|letters
How many herbs and spices are in KFC's original recipe?|KFC herbs and spices|11|1|herbs and spices
How many flavors did Baskin-Robbins famously advertise?|Baskin-Robbins flavors|31|1|flavors
How many "varieties" did Heinz famously advertise?|Heinz varieties|57|1|varieties
How many colors are in a classic bag of M&M's (plain)?|M&M's colors|6|2|colors
How many fluid ounces is a hot Venti at Starbucks?|Hot Venti size|20|3|fl oz
How many fluid ounces is a Starbucks Trenta?|Trenta size|30|4|fl oz
How many holes are in a Ritz cracker?|Ritz holes|7|3|holes
How many stripes are in the Adidas logo?|Adidas stripes|3|1|stripes
How many rings are in the Audi logo?|Audi rings|4|1|rings
How many stars are in the Subaru logo?|Subaru stars|6|2|stars
How many points does the Mercedes-Benz star have?|Mercedes star points|3|1|points
How many colors are in the Google logo?|Google logo colors|4|2|colors
How many color stripes were in Apple's original rainbow logo?|Apple rainbow stripes|6|2|stripes
How many feathers are in the NBC peacock logo?|NBC peacock feathers|6|3|feathers
How many tails does the Starbucks siren have?|Siren's tails|2|2|tails
How many cards are in a standard UNO deck?|UNO deck|112|3|cards|m
How many blocks are in a standard Jenga set?|Jenga blocks|54|2|blocks
How many characters are on each Guess Who? board?|Guess Who? characters|24|3|characters
How many suspects are in the classic game of Clue?|Clue suspects|6|2|suspects
How many weapons are in the classic game of Clue?|Clue weapons|6|2|weapons
How many rooms are on the classic Clue board?|Clue rooms|9|3|rooms
How many wedges do you need to win Trivial Pursuit?|Trivial Pursuit wedges|6|2|wedges
How many terrain hexes are on a standard Catan board?|Catan hexes|19|3|hexes
How many victory points do you need to win standard Catan?|Catan victory points|10|2|points
How many territories are on a classic Risk board?|Risk territories|42|3|territories
How many ships does each player have in classic Battleship?|Battleship ships|5|2|ships
How many cards were in Magic: The Gathering's original Alpha set?|Alpha set cards|295|4|cards
How many points is a Scrabble bingo (using all 7 tiles) worth as a bonus?|Scrabble bingo bonus|50|2|points
How many letter dice are in a classic 4x4 Boggle set?|Boggle dice|16|3|dice
How many hippos are in Hungry Hungry Hippos?|Hungry hippos|4|2|hippos
How many colored circles are in each row of a Twister mat?|Twister circles per row|6|3|circles
How many Smurfs traditionally live in the Smurf village?|Smurf village|100|3|Smurfs
How many reindeer pull Santa's sleigh, counting Rudolph?|Santa's reindeer|9|1|reindeer
How many original Care Bears were there in 1982?|Original Care Bears|10|4|bears|m
What is the highest number called in standard American Bingo?|Bingo numbers|75|2|number
How many squares are on a Bingo card, including the free space?|Bingo card squares|25|2|squares
How many object balls are racked in a standard game of 8-ball?|8-ball rack|15|1|balls
How many numbered segments are on a standard dartboard?|Dartboard segments|20|2|segments
How many points is a bullseye worth in darts?|Bullseye points|50|2|points
How many pins are used in ten-pin bowling? No, candlepin? How many pins in duckpin bowling?|x|0|9|x
How many sides does a standard D&D "d20" die have?|d20 sides|20|1|sides
How many dice are rolled in Yahtzee?|Yahtzee dice|5|1|dice
How many points is a Yahtzee (five of a kind) worth in its box?|Yahtzee box|50|2|points
How many squares are on a Monopoly board's Go-to-Jail... skip|x|0|9|x
How much does it cost to buy Boardwalk in US Monopoly, in dollars?|Boardwalk price|400|2|$
How much do you collect for passing Go in Monopoly, in dollars?|Passing Go|200|1|$
How many hotels are in a standard Monopoly set?|Monopoly hotels|12|3|hotels
How many railroads are on a US Monopoly board?|Monopoly railroads|4|2|railroads
How many Barbie careers has Mattel said Barbie has had, roughly?|Barbie careers|250|4|careers|m
How tall is a standard Barbie doll, in inches?|Barbie height|11.5|3|inches
How many Funko... skip|x|0|9|x
How many Hot Wheels cars has Mattel said it has produced, in billions, roughly?|Hot Wheels made|8|4|billion|m
How many squares are on each face of a standard Rubik's Cube?|Rubik's face squares|9|1|squares
How many colors are on a standard Rubik's Cube?|Rubik's colors|6|1|colors
How many Tamagotchi units have been sold worldwide, in millions, roughly (2025)?|Tamagotchi sales|100|3|million|m|2025
How many Beanie Babies original nine... skip|x|0|9|x
How many people watched the 2025 Super Bowl on US TV, in millions?|Super Bowl LIX viewers|127.7|3|million|m
How many viewers did the M*A*S*H finale draw, in millions?|M*A*S*H finale viewers|105.9|4|million
How many Kardashian... skip|x|0|9|x
How many Spotify monthly listeners... skip|x|0|9|x
How many characters (letters) long can a Wordle answer be?|Wordle word length|5|1|letters
How many stories tall is the Hogwarts... skip|x|0|9|x
How old was Mark Zuckerberg when he founded Facebook?|Zuckerberg's age at founding|19|3|years
How old was Bill Gates when he co-founded Microsoft?|Gates's age at founding|19|3|years
How old was Steve Jobs when he co-founded Apple?|Jobs's age at founding|21|3|years
How old was Mozart when he wrote his first symphony, roughly?|Mozart's first symphony|8|4|years|m
How many Pixar films had been released by the end of 2024?|Pixar films by 2024|28|4|films|m|2024
How many Disney animated features are in the Walt Disney Animation Studios canon through Moana 2?|Disney animated canon|63|4|films|m
How many hours is the extended edition Lord of the Rings trilogy, roughly?|LOTR extended length|11.4|3|hours|m
How many seconds long is the THX "Deep Note" sound, roughly?|THX Deep Note|30|5|seconds|m
How many emoji faces does the original Apple emoji keyboard... skip|x|0|9|x
""")

B("Pop culture", "Pop culture years", """
In what year did the first Harry Potter film come out?|First Harry Potter film|2001|1|year
In what year did "Gangnam Style" go viral?|Gangnam Style viral|2012|1|year
In what year did the Ice Bucket Challenge go viral?|Ice Bucket Challenge|2014|2|year
In what year did Wordle go viral?|Wordle viral|2022|1|year
In what year did the Harlem Shake meme go viral?|Harlem Shake|2013|3|year
In what year did Beanie Babies first go on sale?|Beanie Babies|1993|4|year
In what year did the Tamagotchi first go on sale in Japan?|Tamagotchi|1996|3|year
In what year did the Furby first go on sale?|Furby|1998|3|year
In what year was the first Cabbage Patch Kids craze (the holiday riots)?|Cabbage Patch craze|1983|4|year
In what year were fidget spinners a global craze?|Fidget spinners|2017|2|year
In what year was the Super Soaker first sold?|Super Soaker|1990|4|year
In what year did the first Toy Story toys hit shelves... skip|x|0|9|x
In what year did "Baby Shark" become YouTube's most-viewed video?|Baby Shark record|2020|3|year
In what year did MySpace's "Tom" sell MySpace to News Corp?|MySpace sale|2005|4|year
In what year did Apple first sell songs on iTunes for 99 cents?|iTunes Music Store|2003|3|year
In what year did Napster shut down its original service?|Napster shutdown|2001|3|year
""")

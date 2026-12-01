# Trivia part F: film and TV.
# Row: question|short|value|difficulty|unit[|m][|as_of]
BLOCKS = []
def B(topic, sub, rows):
    BLOCKS.append(dict(topic=topic, sub=sub, tmpl="{}", unit="", scale="log", rows=rows, conf="h"))

B("Film & TV", "Movie trivia", """
In Back to the Future, what speed must the DeLorean reach to time travel, in mph?|DeLorean speed|88|1|mph
In Back to the Future, how many gigawatts does the flux capacitor need?|Flux capacitor power|1.21|2|gigawatts
In Titanic, how many years does old Rose say it has been since the voyage?|"It's been 84 years"|84|2|years
In The Shining, what is the number of the forbidden hotel room in the film?|The Shining room|237|2|room number
In The Hitchhiker's Guide to the Galaxy, what is the answer to the ultimate question?|The answer to everything|42|1|answer
In 2001: A Space Odyssey, what is HAL's model number?|HAL's model number|9000|2|model number
In The Matrix, what is Neo's apartment number?|Neo's apartment|101|3|apartment
In The Shawshank Redemption, how many years does Andy spend in Shawshank?|Andy's years inside|19|3|years
In The Lord of the Rings, how many members are in the Fellowship of the Ring?|Fellowship members|9|2|members
In The Lord of the Rings, how many rings of power were given to the kings of Men?|Rings for Men|9|2|rings
In The Hobbit, how many dwarves join Bilbo on the quest?|Thorin's company dwarves|13|2|dwarves
How old is Bilbo Baggins at his farewell party in The Fellowship of the Ring?|Bilbo's party age|111|2|years
How old is Frodo at Bilbo's farewell party?|Frodo's party age|33|3|years
How many Nazgûl (Ringwraiths) are there?|Ringwraiths|9|2|Nazgûl
How old is Yoda when he dies in Return of the Jedi?|Yoda's age|900|2|years
In Star Wars, the Kessel Run was made in less than how many parsecs?|Kessel Run|12|2|parsecs
What episode number is Star Wars: A New Hope?|A New Hope episode|4|1|episode
How many Death Stars are destroyed in the original Star Wars trilogy?|Death Stars destroyed|2|1|Death Stars
In Star Trek, what is the registry number of the USS Enterprise (NCC-)?|Enterprise registry|1701|3|NCC number
How many episodes of the original Star Trek series were made?|Original Star Trek episodes|79|4|episodes
In Harry Potter, what platform does the Hogwarts Express leave from?|Hogwarts Express platform|9.75|1|platform
How many Weasley children are there?|Weasley children|7|2|children
How many points does catching the Golden Snitch earn in Quidditch?|Golden Snitch points|150|2|points
How many points is a Quidditch goal worth?|Quidditch goal points|10|3|points
How many players are on a Quidditch team?|Quidditch team|7|2|players
How many Deathly Hallows are there?|Deathly Hallows|3|1|Hallows
What is the number of Harry Potter's vault at Gringotts?|Harry's vault|687|4|vault number
How many Infinity Stones are there in the Marvel films?|Infinity Stones|6|1|stones
What percentage of all life does Thanos wipe out with his snap?|Thanos's snap|50|1|%
How many years pass between the snap and the main events of Avengers: Endgame?|Endgame time jump|5|2|years
How many people are on the original Avengers team in The Avengers (2012)?|Original Avengers|6|2|heroes
How many words can Groot say?|Groot's vocabulary|3|2|words
What is James Bond's double-0 number?|Bond's number|7|1|number
In The Godfather, how many sons does Vito Corleone have (biological)?|Corleone sons|3|2|sons
In Forrest Gump, how many years does Forrest spend running across America (rounded down)?|Forrest's run|3|3|years
In Forrest Gump, what is Forrest's IQ?|Forrest's IQ|75|3|IQ
In Rain Man, how many toothpicks fall on the floor?|Rain Man toothpicks|246|3|toothpicks
In Jumanji (1995), how many years is Alan trapped in the game?|Alan's years in Jumanji|26|3|years
In Halloween (1978), how old is Michael Myers when he commits his first murder?|Michael Myers's first murder|6|3|years old
In A Nightmare on Elm Street, what is the house number of the main house on Elm Street?|Elm Street house number|1428|4|house number
In Taken, how many hours does Bryan Mills say he has to find his daughter?|Taken's deadline|96|3|hours
In Speed, below what speed will the bus explode, in mph?|Speed's bus|50|2|mph
In Gone in 60 Seconds (2000), how many cars must the crew steal?|Cars to steal|50|3|cars
In Interstellar, one hour on Miller's planet equals how many years on Earth?|Miller's planet|7|2|years
In Kill Bill, how many names are on the Bride's "Death List"?|Death List|5|2|names
In Cast Away, how many years is Chuck stranded on the island?|Chuck's years stranded|4|2|years
In Life of Pi, how many days is Pi adrift at sea?|Pi's days at sea|227|3|days
In Saving Private Ryan, how many of Ryan's brothers have been killed?|Ryan's brothers|3|2|brothers
In This Is Spinal Tap, the band's amplifiers go up to what number?|Spinal Tap's amps|11|2|number
In Monty Python and the Holy Grail, what number must you count to before throwing the Holy Hand Grenade?|Holy Hand Grenade count|3|2|number
In Gremlins, how many rules are there for caring for a mogwai?|Mogwai rules|3|1|rules
In The Princess Bride, for how many years has Inigo Montoya been seeking revenge?|Inigo's search|20|4|years
In Ferris Bueller's Day Off, how many sick days has Ferris taken this semester, by Rooney's count?|Ferris's sick days|9|4|days
In WALL-E, roughly how many years has WALL-E been alone on Earth?|WALL-E alone|700|3|years
In Up, how old is Carl Fredricksen?|Carl's age|78|3|years
In Frozen, how old is Elsa at her coronation?|Elsa's coronation age|21|3|years
In Tangled, how long is Rapunzel's hair, in feet?|Rapunzel's hair|70|3|feet
On which birthday is Aurora cursed to prick her finger in Sleeping Beauty?|Aurora's curse|16|2|birthday
In 101 Dalmatians (1961), how many puppies do Pongo and Perdita have?|Pongo and Perdita's puppies|15|3|puppies
How many wishes does the Genie grant in Aladdin?|Genie's wishes|3|1|wishes
At what hour does Cinderella's spell break?|Cinderella's deadline|12|1|o'clock
How many emotions are the main characters in Inside Out (2015)?|Inside Out emotions|5|1|emotions
How many new emotions arrive in Inside Out 2?|Inside Out 2 new emotions|4|3|emotions
How many penguins are in the Madagascar penguin team?|Madagascar penguins|4|2|penguins
How many dwarfs are in Snow White and the Seven Dwarfs?|Snow White's dwarfs|7|1|dwarfs
In The Hunger Games, how many tributes compete in a regular Games?|Hunger Games tributes|24|1|tributes
What district is Katniss Everdeen from?|Katniss's district|12|1|district
How many tributes compete in the Second Quarter Quell (the 50th Games)?|50th Games tributes|48|4|tributes
In The Sound of Music, how many von Trapp children are there?|Von Trapp children|7|2|children
In A Christmas Carol, how many spirits visit Scrooge, counting Marley?|Scrooge's visitors|4|2|spirits
How many Pevensie children go through the wardrobe in Narnia?|Pevensie children|4|1|children
How many original Ghostbusters are there in the 1984 film?|Ghostbusters team|4|1|Ghostbusters
In Home Alone, how old is Kevin McCallister?|Kevin's age|8|2|years
In The Fast and the Furious (2001), Brian owes Dom a car that does the quarter mile in how many seconds?|Ten-second car|10|2|seconds
""")

B("Film & TV", "Franchises & Oscars", """
How many films are in the Fast & Furious main series through Fast X?|Fast & Furious films|10|3|films
How many films are in the Saw series through Saw X?|Saw films|10|4|films
How many Pirates of the Caribbean films are there?|Pirates films|5|2|films
How many Rocky films are there (not counting Creed)?|Rocky films|6|2|films
How many Jaws films are there?|Jaws films|4|3|films
How many Indiana Jones films are there?|Indiana Jones films|5|2|films
How many Mission: Impossible films are there through The Final Reckoning?|Mission: Impossible films|8|2|films
How many Shrek films are there?|Shrek films|4|2|films
How many Matrix films are there?|Matrix films|4|2|films
How many Twilight Saga films are there?|Twilight films|5|2|films
How many Peter Jackson Middle-earth films are there?|Middle-earth films|6|2|films
How many Jurassic Park and Jurassic World films are there through Jurassic World Rebirth?|Jurassic films|7|3|films
How many James Bond films did Daniel Craig star in?|Craig's Bond films|5|2|films
How many Eon James Bond films did Roger Moore star in?|Moore's Bond films|7|3|films
How many James Bond films did Pierce Brosnan star in?|Brosnan's Bond films|4|3|films
How many James Bond films did Timothy Dalton star in?|Dalton's Bond films|2|3|films
How many Oscars did Everything Everywhere All at Once win?|EEAAO Oscars|7|3|Oscars
How many Oscars did Oppenheimer win?|Oppenheimer Oscars|7|3|Oscars
How many Oscars did Ben-Hur (1959) win?|Ben-Hur Oscars|11|3|Oscars
How many Oscars did Schindler's List win?|Schindler's List Oscars|7|4|Oscars
How many Oscars did Parasite win?|Parasite Oscars|4|3|Oscars
How many Oscars did Slumdog Millionaire win?|Slumdog Oscars|8|4|Oscars
How many Best Director Oscars has Steven Spielberg won?|Spielberg directing Oscars|2|3|Oscars
How many Oscars did The Lord of the Rings trilogy win in total?|LOTR trilogy Oscars|17|4|Oscars
How old was Macaulay Culkin when Home Alone was released?|Culkin in Home Alone|10|3|years
How old was Daniel Radcliffe when the first Harry Potter film was released?|Radcliffe in the first film|12|3|years
How old was Drew Barrymore when E.T. was released?|Barrymore in E.T.|7|3|years
How old was Tatum O'Neal when she became the youngest competitive Oscar winner?|Tatum O'Neal's Oscar|10|3|years
How old was Anthony Hopkins when he won Best Actor for The Father, the oldest winner?|Hopkins's oldest win|83|3|years
How old was Marlee Matlin when she won Best Actress, the youngest winner?|Marlee Matlin's Oscar|21|4|years
How old was Damien Chazelle when he became the youngest Best Director winner?|Chazelle's Oscar|32|4|years
How many acting Oscars has Daniel Day-Lewis won?|Day-Lewis Oscars|3|3|Oscars
How many acting Oscars has Meryl Streep won?|Streep Oscars|3|3|Oscars
How many acting Oscars has Tom Hanks won?|Hanks Oscars|2|2|Oscars
How many Oscar nominations did Leonardo DiCaprio receive for acting before his first win?|DiCaprio's nominations before winning|4|4|nominations
How many Oscars did Walt Disney receive in total, including honorary awards?|Walt Disney's Oscars|26|4|Oscars|m
How many films has Christopher Nolan directed through Oppenheimer?|Nolan's films|12|4|films
How many feature films did Stanley Kubrick direct?|Kubrick's films|13|4|films
How many feature films has Quentin Tarantino directed, by his own count through Once Upon a Time in Hollywood?|Tarantino's films|9|3|films
""")

B("Film & TV", "TV trivia", """
How many seasons of Game of Thrones were made?|Game of Thrones seasons|8|1|seasons
How many seasons of Breaking Bad were made?|Breaking Bad seasons|5|2|seasons
How many seasons of The Office (US) were made?|The Office seasons|9|2|seasons
How many seasons of How I Met Your Mother were made?|HIMYM seasons|9|3|seasons
How many seasons of The Sopranos were made?|Sopranos seasons|6|3|seasons
How many seasons of Lost were made?|Lost seasons|6|3|seasons
How many seasons of Mad Men were made?|Mad Men seasons|7|3|seasons
How many seasons of The Wire were made?|The Wire seasons|5|3|seasons
How many seasons of Stranger Things were made?|Stranger Things seasons|5|2|seasons
How many seasons of The Crown were made?|The Crown seasons|6|3|seasons
How many seasons of Better Call Saul were made?|Better Call Saul seasons|6|3|seasons
How many seasons of Downton Abbey were made?|Downton Abbey seasons|6|3|seasons
How many seasons of Parks and Recreation were made?|Parks and Rec seasons|7|3|seasons
How many seasons of The Big Bang Theory were made?|Big Bang Theory seasons|12|3|seasons
How many seasons of Succession were made?|Succession seasons|4|3|seasons
How many seasons of Ted Lasso were made in its original run (through 2023)?|Ted Lasso seasons|3|3|seasons
How many episodes are in the first season of Squid Game?|Squid Game season 1|9|3|episodes
How many players start the games in Squid Game's first season?|Squid Game players|456|2|players
How much prize money is at stake in Squid Game's first season, in billions of won?|Squid Game prize|45.6|3|billion won
How many episodes are in HBO's Chernobyl?|Chernobyl episodes|5|3|episodes
How many episodes are in Band of Brothers?|Band of Brothers episodes|10|3|episodes
How many episodes of Fawlty Towers were made?|Fawlty Towers episodes|12|4|episodes
How many times was Ross Geller married in Friends?|Ross's marriages|3|2|marriages
How many children do Homer and Marge Simpson have?|Simpson children|3|1|children
How many fingers does a Simpsons character have on each hand?|Simpsons fingers|4|1|fingers
How old is Walter White at the start of Breaking Bad?|Walter White's age|50|2|years
How many trueborn Stark children are there in Game of Thrones?|Stark children|5|2|children
How many dragons hatch for Daenerys?|Daenerys's dragons|3|1|dragons
How tall is the Wall in Game of Thrones, in feet?|The Wall's height|700|3|feet
How many Emmy Awards did Game of Thrones win?|Game of Thrones Emmys|59|4|Emmys
How many consecutive games did Ken Jennings win on Jeopardy! in 2004?|Ken Jennings streak|74|2|games
How much did Ken Jennings win during his 2004 Jeopardy! streak, in dollars?|Ken Jennings winnings|2520700|4|dollars
What is James Holzhauer's single-game Jeopardy! record, in dollars?|Holzhauer record|131127|4|dollars
What is the street number of SpongeBob's pineapple on Conch Street?|SpongeBob's address|124|3|house number
What is Sesame Street's famous address number?|Sesame Street address|123|2|house number
How many Teletubbies are there?|Teletubbies|4|1|Teletubbies
How many Teenage Mutant Ninja Turtles are there?|Ninja Turtles|4|1|turtles
How many original Mighty Morphin Power Rangers were there?|Original Power Rangers|5|2|Rangers
How many Brady Bunch children are there?|Brady kids|6|2|children
What is the number of the M*A*S*H unit?|M*A*S*H unit|4077|3|unit number
How many episodes of M*A*S*H were made?|M*A*S*H episodes|256|4|episodes|m
How many episodes are in the first season of The Simpsons?|Simpsons season 1|13|4|episodes
How many episodes are in the first season of Friends?|Friends season 1|24|4|episodes
How many episodes of Twin Peaks' original two seasons were made?|Twin Peaks episodes|30|5|episodes
How many contestants started the first season of Survivor?|First Survivor cast|16|4|contestants
How many Doctors has Doctor Who had in its numbered main line, through the Fifteenth Doctor?|Doctors|15|3|Doctors
How many Kardashian-Jenner sisters are there?|Kardashian-Jenner sisters|5|3|sisters
How many dollars does a contestant win for a correct "Final Jeopardy" with no wager? (Trick: the first prize on Who Wants to Be a Millionaire US was?)|x|0|9|x
What was the top prize on the original US Who Wants to Be a Millionaire, in dollars?|Millionaire top prize|1000000|1|dollars
How many seasons of The X-Files were made?|X-Files seasons|11|4|seasons
How many seasons of Seinfeld were made?|Seinfeld season count|9|3|seasons
How many seasons of The Fresh Prince of Bel-Air were made?|Fresh Prince seasons|6|3|seasons
How many seasons of Gilmore Girls were made (original run)?|Gilmore Girls seasons|7|3|seasons
How many seasons of Sex and the City were made?|Sex and the City seasons|6|3|seasons
How many seasons of Buffy the Vampire Slayer were made?|Buffy seasons|7|4|seasons
How many seasons of Dexter were made in its original run?|Dexter seasons|8|4|seasons
How many seasons of Cheers were made?|Cheers seasons|11|4|seasons
How many seasons of Frasier were made in its original run?|Frasier seasons|11|4|seasons
How many seasons of Arrested Development were made?|Arrested Development seasons|5|4|seasons
How many seasons of The West Wing were made?|West Wing seasons|7|4|seasons
How many seasons of Modern Family were made?|Modern Family seasons|11|3|seasons
How many seasons of Brooklyn Nine-Nine were made?|Brooklyn Nine-Nine seasons|8|3|seasons
How many seasons of Schitt's Creek were made?|Schitt's Creek seasons|6|3|seasons
How many seasons of Sherlock (BBC) were made?|Sherlock seasons|4|3|seasons
How many episodes per season did BBC's Sherlock usually have?|Sherlock episodes per season|3|3|episodes
How many seasons of Prison Break were made?|Prison Break seasons|5|4|seasons
How many seasons of Peaky Blinders were made?|Peaky Blinders seasons|6|3|seasons
How many seasons of The Walking Dead were made?|Walking Dead seasons|11|3|seasons
How many seasons of House were made?|House seasons|8|3|seasons
How many seasons of ER were made?|ER seasons|15|4|seasons
How many seasons of Scrubs were made in its original run?|Scrubs seasons|9|4|seasons
How many seasons of Two and a Half Men were made?|Two and a Half Men seasons|12|4|seasons
How many seasons of Glee were made?|Glee seasons|6|4|seasons
How many seasons of Veep were made?|Veep seasons|7|4|seasons
How many seasons of Boardwalk Empire were made?|Boardwalk Empire seasons|5|4|seasons
How many seasons of Ozark were made?|Ozark seasons|4|3|seasons
How many seasons of Six Feet Under were made?|Six Feet Under seasons|5|4|seasons
How many seasons of The Mandalorian were released through 2023?|Mandalorian seasons|3|3|seasons
""")

B("Film & TV", "Film & TV years", """
In what year does Marty McFly travel back to in Back to the Future?|Marty's destination year|1955|1|year
In what year is Back to the Future Part II's future set?|BTTF II future|2015|1|year
In what year is the original Blade Runner set?|Blade Runner's year|2019|2|year
In what year does Judgment Day happen in Terminator 2?|Judgment Day|1997|3|year
In what year does the main story of Stranger Things season 1 take place?|Stranger Things setting|1983|2|year
In what year is Mad Men's first season set?|Mad Men setting|1960|3|year
In what year does Titanic's 1912 voyage happen... no. In what year does the film Apollo 13's mission take place?|x|0|9|x
In what year did The Simpsons first appear as shorts on The Tracey Ullman Show?|Simpsons shorts|1987|4|year
In what year did Michael Jackson headline the Super Bowl halftime show?|MJ halftime show|1993|4|year
In what year did Netflix's Squid Game premiere?|Squid Game premiere|2021|1|year
In what year did The Office (US) premiere?|The Office premiere|2005|2|year
In what year did Grey's Anatomy premiere?|Grey's Anatomy premiere|2005|3|year
In what year did The Walking Dead premiere?|Walking Dead premiere|2010|2|year
In what year did Lost premiere?|Lost premiere|2004|2|year
In what year did The X-Files premiere?|X-Files premiere|1993|3|year
In what year did Cheers premiere?|Cheers premiere|1982|4|year
In what year did The Twilight Saga's first film... skip|x|0|9|x
In what year did MTV's The Real World premiere?|The Real World premiere|1992|4|year
In what year did American Idol premiere?|American Idol premiere|2002|2|year
In what year did Survivor premiere in the US?|Survivor premiere|2000|3|year
In what year did Jeopardy! (Alex Trebek era) premiere?|Trebek's Jeopardy! premiere|1984|4|year
In what year did The Oprah Winfrey Show go national?|Oprah goes national|1986|4|year
""")

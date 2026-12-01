# Hand-curated questions, part B: film & TV, books & art, music, sports.
BLOCKS = []
def B(topic, sub, tmpl, unit, scale, rows, conf="h"):
    BLOCKS.append(dict(topic=topic, sub=sub, tmpl=tmpl, unit=unit, scale=scale, rows=rows, conf=conf))

B("Film & TV", "Release years", "In what year was the film {} released?", "year", "linear", """
Star Wars|1977|1
The Godfather|1972|2
Casablanca|1942|3
Gone with the Wind|1939|3
The Wizard of Oz|1939|3
Citizen Kane|1941|3
Psycho|1960|3
Jaws|1975|2
E.T. the Extra-Terrestrial|1982|2
Back to the Future|1985|2
Jurassic Park|1993|1
Titanic|1997|1
The Matrix|1999|1
Toy Story|1995|1
The Lion King (animated)|1994|1
Forrest Gump|1994|2
Pulp Fiction|1994|2
Schindler's List|1993|2
The Shawshank Redemption|1994|2
Fight Club|1999|2
Gladiator|2000|2
The Dark Knight|2008|1
Avatar|2009|1
Inception|2010|1
The Avengers|2012|1
Frozen|2013|1
Avengers: Endgame|2019|1
Parasite|2019|2
Oppenheimer|2023|1
Barbie|2023|1
Top Gun|1986|2
Top Gun: Maverick|2022|1
Rocky|1976|2
Raiders of the Lost Ark|1981|2
Ghostbusters|1984|2
The Terminator|1984|2
Terminator 2: Judgment Day|1991|2
Alien|1979|2
Aliens|1986|3
Blade Runner|1982|2
2001: A Space Odyssey|1968|2
The Sound of Music|1965|3
Mary Poppins|1964|3
Snow White and the Seven Dwarfs|1937|3
Bambi|1942|4
Cinderella (animated)|1950|3
Some Like It Hot|1959|3
Ben-Hur (Charlton Heston)|1959|3
Lawrence of Arabia|1962|3
Dr. No|1962|3
Goldfinger|1964|3
The Exorcist|1973|3
Taxi Driver|1976|3
Apocalypse Now|1979|3
The Shining|1980|2
Scarface (Al Pacino)|1983|3
Home Alone|1990|1
Pretty Woman|1990|2
The Silence of the Lambs|1991|2
Beauty and the Beast (animated)|1991|2
Aladdin (animated)|1992|2
Fargo|1996|3
Good Will Hunting|1997|2
Saving Private Ryan|1998|2
The Sixth Sense|1999|2
Shrek|2001|1
Harry Potter and the Sorcerer's Stone|2001|1
The Lord of the Rings: The Fellowship of the Ring|2001|1
Finding Nemo|2003|1
Pirates of the Caribbean: The Curse of the Black Pearl|2003|2
Kill Bill: Volume 1|2003|2
Mean Girls|2004|2
Casino Royale (Daniel Craig)|2006|2
Iron Man|2008|1
Up|2009|2
The Social Network|2010|1
Black Panther|2018|1
Get Out|2017|2
La La Land|2016|2
Mad Max: Fury Road|2015|2
Interstellar|2014|1
Gravity|2013|2
The Wolf of Wall Street|2013|2
The Hunger Games|2012|2
Skyfall|2012|2
Joker|2019|1
Dune (Denis Villeneuve)|2021|1
Everything Everywhere All at Once|2022|1
Spirited Away|2001|2
My Neighbor Totoro|1988|3
Akira|1988|3
Seven Samurai|1954|3
Metropolis (Fritz Lang)|1927|4
The Jazz Singer|1927|3
King Kong (original)|1933|3
Frankenstein (Boris Karloff)|1931|4
Modern Times|1936|4
It's a Wonderful Life|1946|3
Singin' in the Rain|1952|3
Rear Window|1954|3
Vertigo|1958|3
North by Northwest|1959|3
Breakfast at Tiffany's|1961|3
The Graduate|1967|3
Easy Rider|1969|4
A Clockwork Orange|1971|3
Chinatown|1974|3
One Flew Over the Cuckoo's Nest|1975|3
Annie Hall|1977|3
Grease|1978|2
Superman (Christopher Reeve)|1978|2
Airplane!|1980|3
The Breakfast Club|1985|2
Ferris Bueller's Day Off|1986|2
Die Hard|1988|2
Dirty Dancing|1987|2
Ghost|1990|3
Thelma & Louise|1991|3
Groundhog Day|1993|2
Braveheart|1995|2
Independence Day|1996|2
Men in Black|1997|2
Armageddon|1998|2
American Beauty|1999|3
Amélie|2001|3
Slumdog Millionaire|2008|2
The Hangover|2009|2
Twilight|2008|2
Bridesmaids|2011|2
Moonlight|2016|2
Coco|2017|2
Inside Out|2015|2
WALL-E|2008|2
Ratatouille|2007|2
Monsters, Inc.|2001|2
The Incredibles|2004|2
Cars|2006|2
Despicable Me|2010|2
Encanto|2021|2
Moana|2016|2
Zootopia|2016|2
The Truman Show|1998|2
Heat|1995|3
Goodfellas|1990|2
Reservoir Dogs|1992|3
Se7en|1995|2
The Usual Suspects|1995|3
Trainspotting|1996|3
Jerry Maguire|1996|3
Notting Hill|1999|3
The Departed|2006|2
No Country for Old Men|2007|2
There Will Be Blood|2007|3
The Grand Budapest Hotel|2014|2
Whiplash|2014|2
Arrival|2016|2
Knives Out|2019|2
Tenet|2020|2
Spider-Man (Tobey Maguire)|2002|2
Batman (Tim Burton)|1989|2
Batman Begins|2005|2
X-Men|2000|2
Wonder Woman|2017|2
Deadpool|2016|2
Guardians of the Galaxy|2014|2
Jumanji (Robin Williams)|1995|2
Mrs. Doubtfire|1993|2
Rain Man|1988|3
Platoon|1986|3
Gandhi|1982|3
Amadeus|1984|3
The Princess Bride|1987|2
Edward Scissorhands|1990|3
The Big Lebowski|1998|2
Clueless|1995|2
Legally Blonde|2001|2
Love Actually|2003|2
The Notebook|2004|2
Avatar: The Way of Water|2022|1
""")

B("Film & TV", "Screen numbers", "{}", "", "log", """
How many Academy Awards did Titanic win?|Titanic's Oscars|11|2|count
How many episodes of Friends were made?|Friends episodes|236|3|episodes
How many episodes of Seinfeld were made?|Seinfeld episodes|180|4|episodes|m
How many episodes of The Office (US) were made?|The Office episodes|201|4|episodes
How many episodes of Breaking Bad were made?|Breaking Bad episodes|62|3|episodes
How many episodes of Game of Thrones were made?|Game of Thrones episodes|73|3|episodes
How long is the theatrical cut of Titanic, in minutes?|Titanic runtime|194|3|minutes
How long is The Godfather, in minutes?|The Godfather runtime|175|3|minutes
How long is the original Star Wars (1977), in minutes?|Star Wars runtime|121|3|minutes
How long is Avengers: Endgame, in minutes?|Endgame runtime|181|3|minutes
How long is Oppenheimer, in minutes?|Oppenheimer runtime|180|3|minutes
How long is Toy Story (1995), in minutes?|Toy Story runtime|81|3|minutes
How tall is an Oscar statuette, in centimeters?|Oscar statuette height|34|4|cm
How many James Bond films did Sean Connery make for Eon Productions?|Connery's Eon Bond films|6|3|films
How many Harry Potter films are there?|Harry Potter films|8|1|films
In what year did The Simpsons first air as a half-hour series?|The Simpsons premiere|1989|2|year
In what year did Friends first air?|Friends premiere|1994|2|year
In what year did Seinfeld first air?|Seinfeld premiere|1989|3|year
In what year did Breaking Bad first air?|Breaking Bad premiere|2008|2|year
In what year did Game of Thrones first air?|Game of Thrones premiere|2011|2|year
In what year did The Sopranos first air?|The Sopranos premiere|1999|3|year
In what year did Stranger Things first stream?|Stranger Things premiere|2016|2|year
In what year did Star Trek (the original series) first air?|Star Trek premiere|1966|3|year
In what year did Doctor Who first air?|Doctor Who premiere|1963|3|year
In what year did Sesame Street first air?|Sesame Street premiere|1969|3|year
In what year did Saturday Night Live first air?|SNL premiere|1975|3|year
In what year did the Academy Awards first take place?|First Oscars|1929|3|year
In what year did the Cannes Film Festival first take place?|First Cannes|1946|4|year
In what year did Netflix release House of Cards, its first major original series?|House of Cards|2013|3|year
In what year did The Twilight Zone first air?|Twilight Zone premiere|1959|4|year
In what year did I Love Lucy first air?|I Love Lucy premiere|1951|4|year
In what year did M*A*S*H's finale air?|MASH finale|1983|4|year
""")

B("Books & art", "Publication years", "In what year was {} first published?", "year", "linear", """
Pride and Prejudice|1813|3
Frankenstein|1818|3
Moby-Dick|1851|3
A Tale of Two Cities|1859|3
Great Expectations (in book form)|1861|4
Alice's Adventures in Wonderland|1865|3
Crime and Punishment|1866|4
The Adventures of Tom Sawyer|1876|4
Treasure Island (in book form)|1883|4
Strange Case of Dr Jekyll and Mr Hyde|1886|4
A Study in Scarlet, the first Sherlock Holmes story|1887|4
Dracula|1897|3
The War of the Worlds (in book form)|1898|4
The Wonderful Wizard of Oz|1900|3
The Great Gatsby|1925|2
Ulysses (James Joyce)|1922|3
Mrs Dalloway|1925|4
The Hobbit|1937|2
Of Mice and Men|1937|3
The Grapes of Wrath|1939|3
Brave New World|1932|3
Nineteen Eighty-Four|1949|2
Animal Farm|1945|3
The Catcher in the Rye|1951|2
The Fellowship of the Ring|1954|3
Lord of the Flies|1954|3
Fahrenheit 451|1953|3
To Kill a Mockingbird|1960|2
Catch-22|1961|3
The Bell Jar|1963|4
In Cold Blood (in book form)|1966|4
One Hundred Years of Solitude|1967|4
Slaughterhouse-Five|1969|3
The Godfather (novel)|1969|4
Charlie and the Chocolate Factory|1964|3
Where the Wild Things Are|1963|3
The Very Hungry Caterpillar|1969|3
The Cat in the Hat|1957|3
Green Eggs and Ham|1960|4
Matilda (Roald Dahl)|1988|3
The Hitchhiker's Guide to the Galaxy (novel)|1979|3
Dune (Frank Herbert)|1965|3
Foundation (Isaac Asimov, in book form)|1951|4
Neuromancer|1984|4
The Handmaid's Tale|1985|3
Beloved (Toni Morrison)|1987|4
The Shining (novel)|1977|3
Carrie (Stephen King)|1974|3
It (Stephen King)|1986|3
Jurassic Park (novel)|1990|3
The Silence of the Lambs (novel)|1988|4
Harry Potter and the Philosopher's Stone|1997|1
Harry Potter and the Deathly Hallows|2007|2
The Da Vinci Code|2003|2
The Hunger Games (novel)|2008|2
Twilight (novel)|2005|2
Gone Girl|2012|2
The Fault in Our Stars|2012|3
The Road (Cormac McCarthy)|2006|3
The Kite Runner|2003|3
Life of Pi|2001|3
The Alchemist (Paulo Coelho)|1988|3
the first part of Don Quixote|1605|3
Robinson Crusoe|1719|4
Gulliver's Travels|1726|4
Les Misérables|1862|3
Madame Bovary (in book form)|1857|4
Jane Eyre|1847|3
Wuthering Heights|1847|3
Little Women (first volume)|1868|3
Uncle Tom's Cabin (in book form)|1852|4
The Scarlet Letter|1850|4
The Picture of Dorian Gray (magazine version)|1890|4
The Jungle Book (Kipling)|1894|4
The Time Machine (H.G. Wells)|1895|4
Around the World in Eighty Days (in book form)|1872|4
The Wealth of Nations|1776|3
The Communist Manifesto|1848|3
The Prince (Machiavelli)|1532|4
Silent Spring|1962|3
A Brief History of Time|1988|3
Things Fall Apart|1958|4
Invisible Man (Ralph Ellison)|1952|4
On the Road (Jack Kerouac)|1957|3
Atlas Shrugged|1957|4
The Fountainhead|1943|4
Gone with the Wind (novel)|1936|3
Rebecca (Daphne du Maurier)|1938|4
The Little Prince|1943|3
Charlotte's Web|1952|3
The Lion, the Witch and the Wardrobe|1950|3
Winnie-the-Pooh|1926|4
Goodnight Moon|1947|4
The Outsiders|1967|4
Freakonomics|2005|3
Thinking, Fast and Slow|2011|3
The Intelligent Investor|1949|3
Security Analysis (Graham and Dodd)|1934|4
The Hunt for Red October|1984|4
""")

B("Books & art", "Art", "In what year {}?", "year", "linear", """
did Van Gogh paint The Starry Night|The Starry Night|1889|3
did Dalí paint The Persistence of Memory|The Persistence of Memory|1931|3
did Picasso paint Guernica|Guernica|1937|3
did Munch paint the first painted version of The Scream|The Scream|1893|3
did Michelangelo finish the Sistine Chapel ceiling|Sistine Chapel ceiling|1512|4
did Rembrandt paint The Night Watch|The Night Watch|1642|4
did Velázquez paint Las Meninas|Las Meninas|1656|4
did Monet paint Impression, Sunrise|Impression, Sunrise|1872|4
did Grant Wood paint American Gothic|American Gothic|1930|3
did Edward Hopper paint Nighthawks|Nighthawks|1942|3
did Warhol make Campbell's Soup Cans|Campbell's Soup Cans|1962|3
did Picasso paint Les Demoiselles d'Avignon|Les Demoiselles d'Avignon|1907|4
did Klimt paint The Kiss|The Kiss|1908|4
did Delacroix paint Liberty Leading the People|Liberty Leading the People|1830|4
did Leutze paint Washington Crossing the Delaware|Washington Crossing the Delaware|1851|4
did Whistler paint Whistler's Mother|Whistler's Mother|1871|4
did Michelangelo complete the statue of David|Michelangelo's David|1504|4
did Duchamp present Fountain, the urinal artwork|Duchamp's Fountain|1917|4
did Banksy's Girl with Balloon shred itself at auction|Banksy shredding|2018|3
did the Louvre open as a public museum|Louvre opens|1793|4
was the Mona Lisa stolen from the Louvre|Mona Lisa theft|1911|4
did the Museum of Modern Art (MoMA) open|MoMA opens|1929|4
""")

B("Books & art", "Art numbers", "{}", "", "log", """
How tall is the Mona Lisa, in centimeters?|Mona Lisa height|77|3|cm
How tall is Michelangelo's David, in meters?|David's height|5.17|3|m
How many lines are in a Shakespearean sonnet?|Sonnet lines|14|2|lines
How many sonnets did Shakespeare publish in his 1609 collection?|Shakespeare's sonnets|154|3|sonnets
How many books are in the Protestant Bible?|Books in the Bible|66|2|books
How many surahs are in the Quran?|Quran surahs|114|3|surahs
How many psalms are in the Book of Psalms?|Psalms|150|3|psalms
How many symphonies did Haydn write (numbered)?|Haydn symphonies|104|4|symphonies
How many symphonies did Beethoven complete?|Beethoven symphonies|9|1|symphonies
How many strings does a modern concert harp have?|Concert harp strings|47|4|strings
How many Harry Potter novels did J.K. Rowling write in the main series?|Harry Potter novels|7|1|novels
How many letters are in the Hawaiian alphabet?|Hawaiian alphabet|13|4|letters
How many letters are in the Russian alphabet?|Russian alphabet|33|3|letters
How many letters are in the Greek alphabet?|Greek alphabet|24|2|letters
How many letters are in the Hebrew alphabet?|Hebrew alphabet|22|4|letters
How many letters are in the Arabic alphabet?|Arabic alphabet|28|4|letters
How many basic hiragana characters are there?|Hiragana|46|4|characters
How many letters are in the Spanish alphabet?|Spanish alphabet|27|3|letters
How many tiles are in a standard English Scrabble set?|Scrabble tiles|100|3|tiles
How many points is the letter Q worth in English Scrabble?|Scrabble Q|10|2|points
""")

B("Music", "Album releases", "In what year was the album {} released?", "year", "linear", """
Thriller (Michael Jackson)|1982|2
Abbey Road|1969|2
Sgt. Pepper's Lonely Hearts Club Band|1967|2
The Dark Side of the Moon|1973|2
Rumours (Fleetwood Mac)|1977|3
Nevermind (Nirvana)|1991|2
Back in Black (AC/DC)|1980|3
Purple Rain|1984|3
Born in the U.S.A.|1984|3
Appetite for Destruction|1987|3
The Wall (Pink Floyd)|1979|3
Led Zeppelin IV|1971|3
Hotel California|1976|3
A Night at the Opera (Queen)|1975|2
Pet Sounds|1966|3
Kind of Blue (Miles Davis)|1959|3
OK Computer|1997|3
The Joshua Tree|1987|3
21 (Adele)|2011|2
Lemonade (Beyoncé)|2016|2
Back to Black (Amy Winehouse)|2006|2
The Miseducation of Lauryn Hill|1998|3
Illmatic|1994|3
The Chronic|1992|3
Ready to Die|1994|3
The Marshall Mathers LP|2000|2
The Blueprint (Jay-Z)|2001|3
My Beautiful Dark Twisted Fantasy|2010|3
good kid, m.A.A.d city|2012|3
Random Access Memories|2013|3
Bad (Michael Jackson)|1987|3
Like a Virgin|1984|3
...Baby One More Time|1999|2
Jagged Little Pill|1995|3
Hybrid Theory|2000|2
American Idiot|2004|2
Is This It (The Strokes)|2001|4
Elephant (The White Stripes)|2003|4
Parachutes (Coldplay)|2000|3
A Rush of Blood to the Head|2002|3
Definitely Maybe (Oasis)|1994|3
(What's the Story) Morning Glory?|1995|3
The Velvet Underground & Nico|1967|4
Highway 61 Revisited|1965|4
Blonde on Blonde|1966|4
Songs in the Key of Life|1976|3
What's Going On (Marvin Gaye)|1971|3
Tapestry (Carole King)|1971|4
Graceland (Paul Simon)|1986|3
Achtung Baby|1991|4
""")

B("Music", "Song releases", "In what year was the song {} first released?", "year", "linear", """
"Yesterday" (The Beatles)|1965|3
"Like a Rolling Stone"|1965|3
"Billie Jean"|1983|3
"Hey Jude"|1968|3
"Imagine" (John Lennon)|1971|3
"Despacito"|2017|1
"Gangnam Style"|2012|1
"Bohemian Rhapsody"|1975|2
"Smells Like Teen Spirit"|1991|2
"Hound Dog" (Elvis Presley)|1956|3
"Johnny B. Goode"|1958|3
"Respect" (Aretha Franklin)|1967|3
"Stairway to Heaven"|1971|3
"Purple Haze"|1967|4
"Dancing Queen"|1976|3
"I Will Always Love You" (Whitney Houston)|1992|2
"Wonderwall"|1995|2
"Crazy in Love"|2003|2
"Hey Ya!"|2003|2
"Uptown Funk"|2014|1
"Shape of You"|2017|1
"Blinding Lights"|2019|1
"Happy" (Pharrell Williams)|2013|1
"Rolling in the Deep"|2010|2
"Single Ladies (Put a Ring on It)"|2008|2
"Toxic" (Britney Spears)|2003|2
"Lose Yourself"|2002|2
"Sweet Child o' Mine"|1987|3
"Livin' on a Prayer"|1986|3
"Like a Prayer"|1989|3
"Take On Me"|1984|3
"Thriller" (single)|1983|3
"Radioactive" (Imagine Dragons)|2012|3
"Mr. Brightside"|2003|2
"Seven Nation Army"|2003|3
"Don't Stop Believin'"|1981|3
"Sweet Caroline"|1969|3
"What a Wonderful World" (Louis Armstrong)|1967|3
"Fly Me to the Moon" (Frank Sinatra version)|1964|4
"Heartbreak Hotel"|1956|3
""")

B("Music", "Music numbers", "{}", "", "log", """
How many keys does a standard piano have?|Piano keys|88|1|keys
How many studio albums did The Beatles release in the UK?|Beatles UK albums|12|3|albums
How many Grammy Awards did Beyoncé hold after the 2025 ceremony?|Beyoncé Grammys|35|3|Grammys|m|2025
How many strings does a standard bass guitar have?|Bass guitar strings|4|1|strings
How many valves does a standard trumpet have?|Trumpet valves|3|2|valves
How many pipes does the largest pipe organ in the world, at Boardwalk Hall in Atlantic City, have?|Boardwalk Hall organ pipes|33114|5|pipes|m
How many minutes long is "Bohemian Rhapsody", rounded to the nearest minute?|Bohemian Rhapsody length|6|2|minutes
How many people were in the band ABBA?|ABBA members|4|1|members
How many number-one singles did The Beatles have on the US Billboard Hot 100?|Beatles US number ones|20|3|singles
How many beats per minute is the classic tempo of "Stayin' Alive", often used for CPR?|Stayin' Alive tempo|104|4|bpm|m
""")

B("Sports", "Sports history", "In what year {}?", "year", "linear", """
were the first modern Olympic Games held|First modern Olympics|1896|2
was the first FIFA World Cup held|First World Cup|1930|2
was the first Super Bowl played|First Super Bowl|1967|2
was the first Tour de France held|First Tour de France|1903|3
was the first Wimbledon Championship held|First Wimbledon|1877|3
was the first Kentucky Derby run|First Kentucky Derby|1875|4
was the first Boston Marathon run|First Boston Marathon|1897|3
was the first Indianapolis 500 held|First Indy 500|1911|4
was the first Masters golf tournament held|First Masters|1934|4
was the first Rugby World Cup held|First Rugby World Cup|1987|4
was the first Cricket World Cup held|First Cricket World Cup|1975|4
were the first Winter Olympics held|First Winter Olympics|1924|3
were the first Paralympic Games held|First Paralympics|1960|4
was the league that became the NBA founded|NBA founded|1946|3
was the league that became the NFL founded|NFL founded|1920|3
was the NHL founded|NHL founded|1917|3
was the first Premier League season played|First Premier League season|1992|2
was the first European Cup (now Champions League) played|First European Cup|1955|4
did Jackie Robinson make his MLB debut|Jackie Robinson debut|1947|2
did Babe Ruth hit 60 home runs in a season|Babe Ruth's 60|1927|4
did Roger Bannister run the first sub-four-minute mile|Four-minute mile|1954|3
did Jesse Owens win four golds in Berlin|Jesse Owens|1936|3
did the US hockey team's "Miracle on Ice" happen|Miracle on Ice|1980|3
did Michael Jordan win his first NBA title|Jordan's first title|1991|3
did Tiger Woods win his first Masters|Tiger's first Masters|1997|3
did Usain Bolt set the 100m world record of 9.58|Bolt's 9.58|2009|3
did Leicester City win the Premier League|Leicester's title|2016|2
did England win the FIFA World Cup|England's World Cup|1966|2
did Maradona score the "Hand of God" goal|Hand of God|1986|3
did the "Rumble in the Jungle" take place|Rumble in the Jungle|1974|3
did the "Thrilla in Manila" take place|Thrilla in Manila|1975|4
did Nadia Comăneci score the first perfect 10 in Olympic gymnastics|Comăneci's perfect 10|1976|3
did Michael Phelps win 8 golds at one Olympics|Phelps' 8 golds|2008|2
did Serena Williams win her first Grand Slam singles title|Serena's first Slam|1999|3
did Roger Federer win his first Wimbledon title|Federer's first Wimbledon|2003|3
was Real Madrid founded|Real Madrid founded|1902|4
was FC Barcelona founded|Barcelona founded|1899|4
was the club that became Manchester United founded|Man United founded|1878|5
did the Boston Red Sox end their 86-year title drought|Red Sox curse ends|2004|2
did the Chicago Cubs end their 108-year World Series drought|Cubs win World Series|2016|2
did London first host the Summer Olympics|London's first Olympics|1908|4
did Paris first host the Summer Olympics|Paris's first Olympics|1900|4
did Tokyo first host the Summer Olympics|Tokyo's first Olympics|1964|3
did Mexico City host the Summer Olympics|Mexico City Olympics|1968|3
did Munich host the Summer Olympics|Munich Olympics|1972|3
did Montreal host the Summer Olympics|Montreal Olympics|1976|3
did Moscow host the Summer Olympics|Moscow Olympics|1980|3
did Los Angeles first host the Summer Olympics|LA's first Olympics|1932|4
did Seoul host the Summer Olympics|Seoul Olympics|1988|3
did Barcelona host the Summer Olympics|Barcelona Olympics|1992|2
did Atlanta host the Summer Olympics|Atlanta Olympics|1996|2
did Sydney host the Summer Olympics|Sydney Olympics|2000|1
did Athens host the Summer Olympics (modern, after 1896)|Athens 2004|2004|2
did Beijing host the Summer Olympics|Beijing Olympics|2008|1
did London host its third Summer Olympics|London 2012|2012|1
did Rio de Janeiro host the Summer Olympics|Rio Olympics|2016|1
did Title IX become US law|Title IX|1972|4
""")

B("Sports", "Records & rules", "{}", "", "log", """
What is the men's 100m world record, in seconds?|Men's 100m record|9.58|2|seconds
What is the men's 200m world record, in seconds?|Men's 200m record|19.19|3|seconds
What is the women's 100m world record, in seconds?|Women's 100m record|10.49|3|seconds
What is the men's high jump world record, in meters?|High jump record|2.45|3|m
What is the men's long jump world record, in meters?|Long jump record|8.95|3|m
How long is a marathon, in meters?|Marathon distance|42195|1|meters
How high is a basketball hoop, in feet?|Hoop height|10|1|feet
How high is a tennis net at the center, in centimeters?|Tennis net height|91.4|3|cm
What is the diameter of a golf hole, in millimeters?|Golf hole diameter|108|3|mm
How long is an NFL field including both end zones, in yards?|NFL field length|120|2|yards
How long is a cricket pitch, in yards?|Cricket pitch length|22|3|yards
How far is it from the pitcher's rubber to home plate in baseball, in feet?|Pitching distance|60.5|3|feet
What is the maximum possible score in ten-pin bowling?|Perfect bowling score|300|2|points
What is the maximum possible break in snooker (no free ball)?|Maximum snooker break|147|3|points
How many Olympic medals did Michael Phelps win in total?|Phelps total medals|28|2|medals
How many Olympic gold medals did Michael Phelps win?|Phelps golds|23|2|medals
How many regular-season NHL goals did Wayne Gretzky score?|Gretzky goals|894|4|goals
How many career home runs did Babe Ruth hit?|Babe Ruth home runs|714|3|home runs
How many career home runs did Hank Aaron hit?|Hank Aaron home runs|755|3|home runs
How many career home runs did Barry Bonds hit?|Barry Bonds home runs|762|4|home runs
How many points did Wilt Chamberlain score in his record single NBA game?|Wilt's single game|100|2|points
How many Olympic gold medals did Usain Bolt win (after reallocation)?|Bolt golds|8|3|medals
How many Grand Slam singles titles did Roger Federer win?|Federer Slams|20|3|titles
How many Grand Slam singles titles did Rafael Nadal win?|Nadal Slams|22|3|titles
How many Grand Slam singles titles did Serena Williams win?|Serena Slams|23|3|titles
How many Grand Slam singles titles did Steffi Graf win?|Graf Slams|22|4|titles
How many players are on the field for one rugby union team?|Rugby union team|15|2|players
How many players are on the field for one Australian rules football team?|Aussie rules team|18|3|players
How wide is a soccer goal, in meters?|Soccer goal width|7.32|3|m
How high is a soccer goal, in meters?|Soccer goal height|2.44|3|m
How long is an NBA court, in feet?|NBA court length|94|3|feet
How long is a full Ironman triathlon in total, in kilometers?|Ironman distance|226|3|km
How heavy is the men's Olympic shot put, in kilograms?|Shot put weight|7.26|4|kg
How many dimples does a typical golf ball have, roughly?|Golf ball dimples|336|5|dimples|m
How long is an Olympic swimming pool, in meters?|Olympic pool length|50|1|meters
How many holes are on a standard golf course?|Golf course holes|18|1|holes
How long does a standard NBA game last in regulation, in minutes?|NBA game length|48|2|minutes
How many hurdles are in a men's 110m hurdles race?|110m hurdles|10|3|hurdles
How tall is the Stanley Cup, in centimeters?|Stanley Cup height|89.5|4|cm|m
""")

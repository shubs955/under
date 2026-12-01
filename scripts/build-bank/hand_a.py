# Hand-curated questions, part A: business & tech, history.
# Row format: name|value|difficulty[|conf][|as_of]   (template blocks)
#         or: phrase|short|value|difficulty[|conf][|as_of]
# conf: h (default) or m. Difficulty 1 (most people land close) to 5 (obscure).

BLOCKS = []
def B(topic, sub, tmpl, unit, scale, rows, conf="h"):
    BLOCKS.append(dict(topic=topic, sub=sub, tmpl=tmpl, unit=unit, scale=scale, rows=rows, conf=conf))

B("Business & tech", "Company founding", "In what year was {} founded?", "year", "linear", """
Apple|1976|1
Microsoft|1975|1
Google|1998|1
Amazon|1994|1
Facebook|2004|1
Netflix|1997|2
Tesla|2003|2
Nike|1964|3
Intel|1968|3
NVIDIA|1993|2
AMD|1969|4
Oracle|1977|4
Adobe|1982|4
Samsung|1938|4
Sony|1946|4
Nintendo|1889|4
Toyota Motor Corporation|1937|3
Ford Motor Company|1903|2
General Motors|1908|3
Honda|1948|4
BMW|1916|4
Porsche|1931|4
Volkswagen|1937|3
IKEA|1943|4
The LEGO Group|1932|3
The Walt Disney Company|1923|3
Warner Bros.|1923|4
Starbucks|1971|3
Walmart|1962|3
Costco|1983|3
The Home Depot|1978|4
eBay|1995|2
PayPal|1998|3
Twitter|2006|1
YouTube|2005|1
Instagram|2010|1
Snapchat|2011|2
Spotify|2006|2
Airbnb|2008|2
Uber|2009|2
Lyft|2012|3
Reddit|2005|2
LinkedIn|2002|2
WhatsApp|2009|2
Zoom|2011|3
Shopify|2006|4
Salesforce|1999|3
Dell|1984|3
Hewlett-Packard|1939|3
Cisco|1984|4
Qualcomm|1985|4
Boeing|1916|3
Airbus|1970|4
SpaceX|2002|2
Blue Origin|2000|4
OpenAI|2015|1
Anthropic|2021|1
DeepMind|2010|3
Goldman Sachs|1869|4
American Express|1850|4
Harley-Davidson|1903|3
Levi Strauss & Co.|1853|4
Adidas|1949|4
Puma|1948|5
Rolex|1905|4
Louis Vuitton|1854|4
Chanel|1910|4
Gucci|1921|4
Hermès|1837|5
Tiffany & Co.|1837|5
Heinz|1869|5
Kellogg's|1906|5
Hershey's|1894|4
Nestlé|1866|5
Guinness|1759|4
Heineken|1864|5
Kodak|1888|4
Xerox|1906|5
3M|1902|5
Johnson & Johnson|1886|4
Procter & Gamble|1837|5
Pfizer|1849|5
Bayer|1863|5
Siemens|1847|5
Philips|1891|5
Nokia|1865|4
Ericsson|1876|5
Motorola|1928|4
Panasonic|1918|5
Canon|1937|5
Nikon|1917|5
Hitachi|1910|5
Alibaba|1999|3
Tencent|1998|4
Baidu|2000|4
Huawei|1987|4
Xiaomi|2010|3
ByteDance|2012|3
Virgin Atlantic|1984|4
Ryanair|1984|5
Pixar|1986|3
DreamWorks|1994|4
HBO|1972|4
ESPN|1979|4
MTV|1981|3
CNN|1980|3
the BBC|1922|4
Red Bull|1987|4
Domino's Pizza|1960|4
Subway|1965|4
Chipotle|1993|4
In-N-Out Burger|1948|5
Krispy Kreme|1937|5
Dunkin' Donuts|1950|4
Wendy's|1969|4
Taco Bell|1962|4
Pizza Hut|1958|4
Hulu|2007|4
Twitch|2011|3
Discord|2015|3
Tumblr|2007|3
MySpace|2003|2
Yahoo|1994|2
Napster|1999|3
Skype|2003|3
Dropbox|2007|3
GitHub|2008|3
Stripe|2010|3
Coinbase|2012|3
Robinhood|2013|3
Palantir|2003|4
Anduril|2017|3
Arm|1990|4
TSMC|1987|4
ASML|1984|5
Netscape|1994|3
Atari|1972|3
Electronic Arts|1982|4
Activision|1979|4
Valve|1996|4
Epic Games|1991|4
Blizzard Entertainment|1991|4
Rockstar Games|1998|4
Ubisoft|1986|5
Mojang|2009|4
Riot Games|2006|4
""")

B("Business & tech", "Product launches", "In what year {}?", "year", "linear", """
did the first iPhone go on sale|iPhone|2007|1
was the first iPad released|iPad|2010|2
was the first iPod released|iPod|2001|2
was the original Apple Macintosh released|Macintosh|1984|2
was the first Apple Watch released|Apple Watch|2015|3
were the first AirPods released|AirPods|2016|3
was Windows XP released|Windows XP|2001|3
did the first Android phone go on sale|First Android phone|2008|3
did Gmail launch|Gmail|2004|3
did Google Maps launch|Google Maps|2005|3
was Google Chrome first released|Google Chrome|2008|3
was the first Amazon Kindle released|Kindle|2007|3
was the first Amazon Echo released|Amazon Echo|2014|3
was the Nintendo Wii released|Nintendo Wii|2006|2
was the Nintendo Switch released|Nintendo Switch|2017|2
was the original Game Boy released|Game Boy|1989|3
was the original PlayStation first released in Japan|PlayStation|1994|3
was the original Xbox released|Xbox|2001|2
was the Xbox 360 released|Xbox 360|2005|3
was the PlayStation 2 released|PlayStation 2|2000|2
was the arcade game Pac-Man released|Pac-Man|1980|3
was Tetris created|Tetris|1984|3
was Super Mario Bros. released|Super Mario Bros.|1985|3
was Fortnite released|Fortnite|2017|2
were the first Pokémon games released in Japan|Pokémon games|1996|3
was Pokémon Go released|Pokémon Go|2016|1
was World of Warcraft released|World of Warcraft|2004|3
was Grand Theft Auto V released|GTA V|2013|2
was The Sims released|The Sims|2000|3
was ChatGPT released to the public|ChatGPT|2022|1
was the Sony Walkman launched|Walkman|1979|3
did compact discs first go on sale|Compact disc|1982|3
did VHS tapes first go on sale|VHS|1976|4
was Blu-ray launched|Blu-ray|2006|4
did the Ford Model T go on sale|Ford Model T|1908|3
did the Toyota Prius go on sale in Japan|Toyota Prius|1997|4
did the Tesla Model S go on sale|Tesla Model S|2012|3
did Concorde begin commercial flights|Concorde|1976|3
did the Boeing 747 make its first flight|Boeing 747|1969|3
did Post-it Notes go on sale nationwide in the US|Post-it Notes|1980|4
was the Rubik's Cube invented|Rubik's Cube|1974|3
was the Barbie doll launched|Barbie|1959|3
did Parker Brothers first publish Monopoly|Monopoly|1935|4
was Coca-Cola first sold|Coca-Cola|1886|3
was the modern interlocking LEGO brick patented|LEGO brick|1958|4
did Netflix start streaming video|Netflix streaming|2007|3
did Spotify launch|Spotify launch|2008|3
did Wikipedia launch|Wikipedia|2001|1
did Tim Berners-Lee propose the World Wide Web|World Wide Web proposal|1989|2
did the first website go online|First website|1991|3
did Ray Tomlinson send the first network email|First email|1971|3
was the first SMS text message sent|First text message|1992|3
was the USB standard first released|USB|1996|4
was the first Wi-Fi standard (802.11) released|Wi-Fi standard|1997|4
did Apple open the App Store|App Store|2008|3
were emoji first created in Japan|Emoji|1999|4
was the QR code invented|QR code|1994|4
was the first product scanned with a barcode|First barcode scan|1974|4
was the first cash machine (ATM) installed in London|First ATM|1967|4
was the Diners Club card, the first multipurpose charge card, introduced|Diners Club card|1950|4
did the Bitcoin network launch|Bitcoin network|2009|2
was the Intel 4004 microprocessor released|Intel 4004|1971|3
was the first version of Linux released|Linux|1991|3
was the first version of Python released|Python|1991|4
was Java first released|Java|1995|4
was JavaScript created|JavaScript|1995|4
was the C programming language created|C language|1972|4
""")

B("Science & nature", "Discoveries & inventions", "In what year {}?", "year", "linear", """
did Alexander Graham Bell patent the telephone|Telephone patent|1876|2
did Edison demonstrate his practical light bulb|Edison's light bulb|1879|2
did the Wright brothers make their first powered flight|First powered flight|1903|1
did Alexander Fleming discover penicillin|Penicillin|1928|2
did Wilhelm Röntgen discover X-rays|X-rays|1895|3
did John Logie Baird first demonstrate television|Television demo|1926|3
was the transistor invented at Bell Labs|Transistor|1947|3
was the first working laser built|Laser|1960|4
was the double-helix structure of DNA published|DNA double helix|1953|2
did Einstein publish special relativity|Special relativity|1905|2
did Einstein publish general relativity|General relativity|1915|3
did Newton publish the Principia|Newton's Principia|1687|3
did Darwin publish On the Origin of Species|Origin of Species|1859|2
did Mendeleev publish his periodic table|Periodic table|1869|3
did Galileo discover Jupiter's four largest moons|Galilean moons|1610|4
did Copernicus publish his heliocentric theory|Copernicus|1543|4
did Edward Jenner test the first vaccine|First vaccine|1796|3
was ether anesthesia first demonstrated in public surgery|Ether anesthesia|1846|4
was the stethoscope invented|Stethoscope|1816|5
did Alfred Nobel patent dynamite|Dynamite|1867|4
did Samuel Morse send the first long-distance telegraph message|Morse telegraph|1844|3
did Edison invent the phonograph|Phonograph|1877|3
did the Lumière brothers hold their first public film screening|First film screening|1895|3
did Karl Benz patent his motor car|Benz motor car|1886|3
was insulin discovered|Insulin|1921|4
was the neutron discovered|Neutron|1932|4
did J.J. Thomson discover the electron|Electron|1897|3
was nuclear fission discovered|Nuclear fission|1938|4
did the first nuclear reactor, Chicago Pile-1, go critical|First nuclear reactor|1942|4
was the first atomic bomb tested|First atomic bomb test|1945|2
was the Salk polio vaccine announced as safe and effective|Polio vaccine|1955|3
was the first human heart transplant performed|First heart transplant|1967|3
was the first IVF baby born|First IVF baby|1978|3
was Dolly the sheep born|Dolly the sheep|1996|3
was the Human Genome Project declared complete|Human Genome Project|2003|3
was the CRISPR gene-editing paper by Doudna and Charpentier published|CRISPR|2012|3
was the discovery of the Higgs boson announced|Higgs boson|2012|2
were gravitational waves first detected|Gravitational waves|2015|3
was Pluto discovered|Pluto discovered|1930|3
was Neptune discovered|Neptune discovered|1846|4
was Uranus discovered|Uranus discovered|1781|4
was the first planet orbiting a Sun-like star discovered|First exoplanet|1995|4
did the first jet-powered aircraft fly|First jet aircraft|1939|4
did Douglas Engelbart demonstrate the computer mouse|Computer mouse demo|1968|4
was the first message sent over ARPANET|ARPANET|1969|3
did Alan Turing publish his paper on computable numbers|Turing machine paper|1936|4
did the WHO declare smallpox eradicated|Smallpox eradicated|1980|3
""")

B("History", "Events", "In what year {}?", "year", "linear", """
was Magna Carta sealed|Magna Carta|1215|3
was the Battle of Hastings fought|Battle of Hastings|1066|3
did Columbus first reach the Americas|Columbus reaches the Americas|1492|1
did Constantinople fall to the Ottomans|Fall of Constantinople|1453|3
did Martin Luther post his Ninety-five Theses|Ninety-five Theses|1517|3
did the Spanish Armada sail against England|Spanish Armada|1588|3
was William Shakespeare born|Shakespeare born|1564|3
did the Mayflower land at Plymouth|Mayflower|1620|3
did the Great Fire of London happen|Great Fire of London|1666|3
was the US Declaration of Independence adopted|Declaration of Independence|1776|1
was the Bastille stormed|Storming of the Bastille|1789|2
was the US Constitution signed|US Constitution|1787|3
was the Battle of Waterloo fought|Battle of Waterloo|1815|2
did the US make the Louisiana Purchase|Louisiana Purchase|1803|3
did Britain pass the Slavery Abolition Act|Slavery Abolition Act|1833|4
did Lincoln issue the Emancipation Proclamation|Emancipation Proclamation|1863|2
did the American Civil War begin|US Civil War begins|1861|2
was Abraham Lincoln assassinated|Lincoln assassinated|1865|2
was the German Empire proclaimed|German unification|1871|3
was the Kingdom of Italy proclaimed|Italian unification|1861|4
did Japan's Meiji Restoration begin|Meiji Restoration|1868|4
did the Suez Canal open|Suez Canal opens|1869|3
was the US transcontinental railroad completed|Transcontinental railroad|1869|3
did the Titanic sink|Titanic sinks|1912|1
did World War I begin|WWI begins|1914|1
did World War I end|WWI ends|1918|1
did the October Revolution take place in Russia|Russian Revolution|1917|2
was the 19th Amendment (US women's vote) ratified|19th Amendment|1920|3
did the Wall Street Crash happen|Wall Street Crash|1929|2
did Hitler become chancellor of Germany|Hitler chancellor|1933|3
did World War II begin|WWII begins|1939|1
was Pearl Harbor attacked|Pearl Harbor|1941|1
did the D-Day landings take place|D-Day|1944|1
did World War II end|WWII ends|1945|1
did India gain independence|Indian independence|1947|2
was the State of Israel declared|Israel founded|1948|2
was the People's Republic of China proclaimed|PRC proclaimed|1949|2
did the Korean War begin|Korean War begins|1950|3
was Queen Elizabeth II crowned|Elizabeth II coronation|1953|3
was Brown v. Board of Education decided|Brown v. Board|1954|3
was Sputnik launched|Sputnik|1957|2
did the Cuban Missile Crisis take place|Cuban Missile Crisis|1962|2
was John F. Kennedy assassinated|JFK assassinated|1963|1
was the Berlin Wall built|Berlin Wall built|1961|2
did the Berlin Wall fall|Berlin Wall falls|1989|1
did humans first land on the Moon|Moon landing|1969|1
did Richard Nixon resign|Nixon resigns|1974|2
did Saigon fall|Fall of Saigon|1975|3
did the Iranian Revolution take place|Iranian Revolution|1979|3
did the Chernobyl disaster happen|Chernobyl|1986|2
was the Soviet Union dissolved|USSR dissolved|1991|1
was Nelson Mandela released from prison|Mandela released|1990|2
did Nelson Mandela become president of South Africa|Mandela president|1994|3
did euro banknotes and coins enter circulation|Euro cash|2002|2
was Hong Kong handed over to China|Hong Kong handover|1997|2
did the September 11 attacks happen|9/11|2001|1
did the Iraq War begin|Iraq War begins|2003|2
did Hurricane Katrina strike New Orleans|Hurricane Katrina|2005|2
did Lehman Brothers collapse|Lehman collapse|2008|1
did the UK vote to leave the EU|Brexit referendum|2016|1
did the WHO declare COVID-19 a pandemic|COVID pandemic declared|2020|1
did the Fukushima nuclear disaster happen|Fukushima|2011|2
did Mount Vesuvius bury Pompeii (AD)|Pompeii|79|3
was the last Western Roman emperor deposed (AD)|Fall of Rome|476|4
was Charlemagne crowned emperor|Charlemagne crowned|800|4
was the Battle of Tours fought|Battle of Tours|732|5
did the Black Death reach Europe|Black Death|1347|4
did the Hundred Years' War begin|Hundred Years' War|1337|5
was Joan of Arc executed|Joan of Arc|1431|4
did Henry VIII become king|Henry VIII|1509|4
did Elizabeth I become queen|Elizabeth I|1558|4
did the Thirty Years' War begin|Thirty Years' War|1618|4
was the Peace of Westphalia signed|Peace of Westphalia|1648|4
did the Glorious Revolution take place|Glorious Revolution|1688|4
did the Acts of Union join England and Scotland|Acts of Union|1707|4
did the Seven Years' War begin|Seven Years' War|1756|5
did the Boston Tea Party happen|Boston Tea Party|1773|3
was Napoleon crowned emperor|Napoleon crowned|1804|3
was the Battle of Trafalgar fought|Battle of Trafalgar|1805|3
did Mexico's war of independence begin|Mexican independence|1810|4
did the Greek War of Independence begin|Greek independence|1821|5
did Queen Victoria take the throne|Victoria crowned|1837|3
did the California Gold Rush begin|Gold Rush|1848|3
did the Irish Great Famine begin|Irish Famine|1845|4
did the Crimean War begin|Crimean War|1853|4
did the Indian Rebellion against British rule begin|Indian Rebellion|1857|4
did the US buy Alaska from Russia|Alaska Purchase|1867|3
did the great San Francisco earthquake strike|SF earthquake|1906|3
was the Lusitania sunk|Lusitania|1915|4
did US Prohibition begin|Prohibition begins|1920|3
did US Prohibition end|Prohibition ends|1933|3
did Charles Lindbergh fly solo across the Atlantic|Lindbergh's flight|1927|3
did Amelia Earhart disappear|Earhart disappears|1937|3
did the Hindenburg disaster happen|Hindenburg|1937|3
did the Spanish Civil War begin|Spanish Civil War|1936|4
did Gandhi lead the Salt March|Salt March|1930|4
did the Marshall Plan begin|Marshall Plan|1948|4
did the Berlin Airlift begin|Berlin Airlift|1948|4
did Rosa Parks refuse to give up her bus seat|Rosa Parks|1955|3
did Martin Luther King Jr. give his "I Have a Dream" speech|I Have a Dream|1963|2
was the US Civil Rights Act signed|Civil Rights Act|1964|3
did Woodstock take place|Woodstock|1969|2
was the first Earth Day held|First Earth Day|1970|4
did the OPEC oil embargo begin|Oil embargo|1973|3
did Elvis Presley die|Elvis dies|1977|3
was John Lennon killed|Lennon killed|1980|3
was the Falklands War fought|Falklands War|1982|3
was Live Aid held|Live Aid|1985|3
did Princess Diana die|Diana dies|1997|2
did the Indian Ocean tsunami strike|Indian Ocean tsunami|2004|2
did German reunification take place|German reunification|1990|2
was the Maastricht Treaty signed|Maastricht Treaty|1992|4
was the Good Friday Agreement signed|Good Friday Agreement|1998|3
were the first Nobel Prizes awarded|First Nobel Prizes|1901|3
did Queen Elizabeth II die|Elizabeth II dies|2022|1
was the Battle of Agincourt fought|Agincourt|1415|4
was the Battle of Bannockburn fought|Bannockburn|1314|5
was Genghis Khan proclaimed ruler of the Mongols|Genghis Khan|1206|5
did the Aztec capital Tenochtitlan fall to the Spanish|Tenochtitlan falls|1521|4
did Magellan's expedition set sail|Magellan sets sail|1519|4
did Vasco da Gama reach India by sea|Vasco da Gama|1498|4
was Jamestown founded|Jamestown|1607|3
was Quebec City founded|Quebec City|1608|5
did New Amsterdam become New York|New York renamed|1664|5
did the Salem witch trials take place|Salem witch trials|1692|4
was the Bank of England founded|Bank of England|1694|5
did Captain Cook land at Botany Bay|Cook at Botany Bay|1770|4
did the First Fleet arrive at Sydney Cove|First Fleet|1788|4
did Haiti declare independence|Haitian independence|1804|4
did Brazil declare independence|Brazilian independence|1822|4
did Texas declare independence from Mexico|Texas independence|1836|4
was the Treaty of Waitangi signed|Treaty of Waitangi|1840|4
did Canadian Confederation take place|Canadian Confederation|1867|3
did Australia's colonies federate|Australian federation|1901|3
did New Zealand give women the vote|NZ women's vote|1893|4
did the Second Boer War begin|Boer War|1899|5
did the Russo-Japanese War begin|Russo-Japanese War|1904|5
did the Easter Rising take place in Dublin|Easter Rising|1916|4
was the Republic of Turkey proclaimed|Turkish Republic|1923|4
did the Long March begin|Long March|1934|5
did Ghana gain independence|Ghana independence|1957|4
did the Cuban Revolution triumph|Cuban Revolution|1959|3
did Algeria gain independence|Algerian independence|1962|5
did Singapore become independent|Singapore independence|1965|4
was the Six-Day War fought|Six-Day War|1967|4
did the Prague Spring happen|Prague Spring|1968|4
did Bangladesh gain independence|Bangladesh independence|1971|4
was the Polish trade union Solidarity founded|Solidarity|1980|5
did Iraq invade Kuwait|Iraq invades Kuwait|1990|3
did Apollo 13 suffer its in-flight explosion|Apollo 13|1970|3
did the Notre-Dame de Paris fire happen|Notre-Dame fire|2019|1
""")

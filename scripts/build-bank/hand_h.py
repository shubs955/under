# Trivia part H: animals and sports.
BLOCKS = []
def B(topic, sub, rows, tmpl=None):
    if tmpl:
        BLOCKS.append(dict(topic=topic, sub=sub, tmpl=tmpl, unit="year", scale="linear", rows=rows, conf="h"))
    else:
        BLOCKS.append(dict(topic=topic, sub=sub, tmpl="{}", unit="", scale="log", rows=rows, conf="h"))

B("Animals", "Animal anatomy", """
How many legs does an insect have?|Insect legs|6|1|legs
How many legs does a crab have, including claws?|Crab legs|10|2|legs
How many arms does an octopus have?|Octopus arms|8|1|arms
How many arms and tentacles does a squid have in total?|Squid limbs|10|3|limbs
How many arms does a typical starfish have?|Starfish arms|5|1|arms
How many hearts does a squid have?|Squid hearts|3|3|hearts
How many pairs of aortic arches ("hearts") does an earthworm have?|Earthworm hearts|5|3|pairs
How many compartments does a cow's stomach have?|Cow stomach|4|1|compartments
How many toes does a typical cat have in total?|Cat toes|18|3|toes
How many toes does an ostrich have on each foot?|Ostrich toes|2|3|toes
How many eyes does a honeybee have?|Bee eyes|5|3|eyes
How many wings does a bee have?|Bee wings|4|2|wings
How many humps does a Bactrian camel have?|Bactrian humps|2|1|humps
How many teats does a cow have?|Cow teats|4|2|teats
How many degrees can an owl rotate its head?|Owl head rotation|270|2|degrees
How many muscles move each of a cat's ears?|Cat ear muscles|32|4|muscles|m
How many muscles are in an elephant's trunk, by common estimates?|Elephant trunk muscles|40000|4|muscles|m
How many legs does the record-holding millipede, Eumillipes persephone, have?|Most legs on a millipede|1306|4|legs
How many teeth does a saltwater crocodile have, roughly?|Crocodile teeth|66|4|teeth|m
How many spines does a hedgehog have, roughly?|Hedgehog spines|6000|4|spines|m
How many quills does a North American porcupine have, roughly?|Porcupine quills|30000|4|quills|m
How many smell receptors does a dog's nose have, in millions, roughly?|Dog smell receptors|300|4|million|m
How long is a giraffe's tongue, in centimeters, roughly?|Giraffe tongue|50|3|cm|m
How many teeth does an adult horse typically have (male)?|Horse teeth|40|4|teeth|m
How many bones are in a cat's tail, roughly?|Cat tail bones|20|4|bones|m
How many chambers does a crocodile's heart have?|Crocodile heart|4|3|chambers
How many eyes does a scallop have, up to?|Scallop eyes|200|5|eyes|m
How many tentacles does a lion's mane jellyfish... skip|x|0|9|x
How long can a narwhal's tusk grow, in meters?|Narwhal tusk|3|4|meters|m
How many vertebrae are in a swan's neck?|Swan neck vertebrae|25|5|vertebrae|m
How many feathers does a bald eagle have, roughly?|Bald eagle feathers|7000|4|feathers|m
How many legs does a caterpillar's thorax carry (true legs)?|Caterpillar true legs|6|3|legs
How many noses... skip|x|0|9|x
""")

B("Animals", "Animal records", """
What is the top speed of a greyhound, in km/h, roughly?|Greyhound speed|72|3|km/h|m
What is the top running speed of an ostrich, in km/h, roughly?|Ostrich speed|70|3|km/h|m
What is the top speed of a pronghorn, in km/h, roughly?|Pronghorn speed|88|4|km/h|m
What is the top speed of a black mamba, in km/h, roughly?|Black mamba speed|20|4|km/h|m
How tall can an ostrich stand, in meters?|Ostrich height|2.7|4|meters|m
How tall is an adult male African elephant at the shoulder, in meters, roughly?|Elephant shoulder height|3.3|3|meters|m
How long was Lolong, the longest crocodile ever measured in captivity, in meters?|Lolong's length|6.17|4|meters
How much does an adult male polar bear weigh, in kilograms, roughly?|Polar bear weight|450|4|kg|m
How much does a silverback gorilla weigh, in kilograms, roughly?|Silverback weight|160|4|kg|m
How much does an adult capybara weigh, in kilograms, roughly?|Capybara weight|50|4|kg|m
How much does a bee hummingbird, the smallest bird, weigh, in grams?|Bee hummingbird weight|2|4|grams|m
How long can a whale shark grow, in meters, by typical maximum estimates?|Whale shark length|18|4|meters|m
How long is an adult emperor penguin, in centimeters, roughly?|Emperor penguin height|115|3|cm|m
How much does a newborn blue whale calf weigh, in tonnes, roughly?|Blue whale calf|2.7|4|tonnes|m
How much does a newborn giant panda weigh, in grams, roughly?|Newborn panda|100|4|grams|m
How many kilograms of food can an adult elephant eat in a day, roughly?|Elephant daily food|150|3|kg|m
How wide is a wandering albatross's wingspan, in meters, at most (record)?|Albatross wingspan|3.7|3|meters|m
How wide is an Andean condor's wingspan, in meters, roughly?|Condor wingspan|3.2|4|meters|m
How far does an Arctic tern fly in its yearly migration, in kilometers, roughly?|Arctic tern migration|70000|4|km|m
How far do monarch butterflies migrate, in kilometers, at most?|Monarch migration|4800|4|km|m
How old was Bluey, the oldest verified dog, when she died, in years?|Oldest dog|29|4|years|m
How old was Creme Puff, the oldest cat on record, when she died, in years?|Oldest cat|38|4|years
How many times per second can a mosquito beat its wings, roughly?|Mosquito wing beats|500|4|beats|m
How many species of bat are there, roughly?|Bat species|1400|4|species|m
How many species of bear are there?|Bear species|8|3|species
How many species of hummingbird are there, roughly?|Hummingbird species|366|4|species|m
How many kilograms of bamboo can a giant panda eat in a day, at most, roughly?|Panda bamboo|38|4|kg|m
How many hours a day does a typical house cat sleep, roughly?|Cat sleep|15|3|hours|m
How many times its body weight can an ant lift, by the common estimate?|Ant strength|50|3|times|m
What percentage of a kiwi's body weight is its egg, roughly?|Kiwi egg|20|4|%|m
How long is a newborn kangaroo joey, in centimeters, roughly?|Joey at birth|2|4|cm|m
How many days does a hamster pregnancy last, roughly?|Hamster pregnancy|16|5|days|m
How many days does a rabbit pregnancy last, roughly?|Rabbit pregnancy|31|4|days|m
How many days does a dog pregnancy last, roughly?|Dog pregnancy|63|3|days|m
How many days does a cat pregnancy last, roughly?|Cat pregnancy|65|3|days|m
How many months does a horse pregnancy last, roughly?|Horse pregnancy|11|3|months|m
How many months does a giraffe pregnancy last, roughly?|Giraffe pregnancy|15|4|months|m
How many months does a cow pregnancy last, roughly?|Cow pregnancy|9|2|months|m
How many months does a blue whale pregnancy last, roughly?|Blue whale pregnancy|11|4|months|m
How many eggs can a female sea turtle lay in a season, roughly (several nests)?|Sea turtle season|500|5|eggs|m
How many babies can a pair of rabbits... skip|x|0|9|x
How many species of cat (Felidae) are there?|Cat species|41|4|species|m
How many species of crocodilian are there, roughly?|Crocodilian species|26|5|species|m
How many species of shark are there, roughly?|Shark species|540|4|species|m
How many species of snake are there, roughly?|Snake species|4000|4|species|m
How many species of ant are there, roughly?|Ant species|14000|5|species|m
How many species of owl are there, roughly?|Owl species|250|4|species|m
How many species of primate are there, roughly?|Primate species|500|4|species|m
How many species of parrot are there, roughly?|Parrot species|400|4|species|m
How many dog breeds does the American Kennel Club recognize (2025)?|AKC breeds|202|3|breeds|m|2025
How many tigers are left in the wild, roughly (2023 estimate)?|Wild tigers|5500|3|tigers|m|2023
How many giant pandas live in the wild, roughly (latest census)?|Wild pandas|1864|3|pandas|m
How many northern white rhinos are left alive?|Northern white rhinos|2|3|rhinos
How many mountain gorillas live in the wild, roughly (2018 census)?|Mountain gorillas|1063|4|gorillas|m
How many African elephants are there, roughly (2016 census)?|African elephants|415000|4|elephants|m
How long can a tardigrade survive without water, in years, by common estimates?|Tardigrade dry survival|30|5|years|m
How deep can a sperm whale dive, in meters, roughly?|Sperm whale dive|2250|4|meters|m
How long can a sperm whale hold its breath, in minutes, roughly?|Sperm whale breath|90|4|minutes|m
How long can a sea turtle stay underwater while resting, in hours, roughly?|Sea turtle rest dive|7|5|hours|m
How fast can a hippo run, in km/h, roughly?|Hippo speed|30|4|km/h|m
How fast can a grizzly bear run, in km/h, roughly?|Grizzly speed|56|4|km/h|m
How fast can a kangaroo hop, in km/h, at top speed?|Kangaroo speed|70|4|km/h|m
How far can a kangaroo jump in one bound, in meters, at most?|Kangaroo jump|9|4|meters|m
How high can a flea jump, in centimeters, roughly?|Flea jump|18|4|cm|m
How many eggs does a common cuckoo lay in a season, roughly (in other birds' nests)?|Cuckoo eggs|20|5|eggs|m
""")

B("Animals", "Animal life", """
How long do mayflies live as adults, typically, in hours (some species)?|Adult mayfly life|24|4|hours|m
How long does a worker honeybee live in summer, in weeks, roughly?|Worker bee lifespan|6|4|weeks|m
How long can a queen honeybee live, in years, roughly?|Queen bee lifespan|4|4|years|m
How long can a bowhead whale live, in years, at most (estimated)?|Bowhead whale lifespan|211|4|years|m
How long can a Galápagos tortoise live, in years, roughly?|Galápagos tortoise lifespan|100|3|years|m
How long can an African grey parrot live in captivity, in years, roughly?|Parrot lifespan|60|4|years|m
How long does a house mouse live in the wild, in months, roughly?|Mouse lifespan|12|4|months|m
How long can a koi fish live, in years, roughly?|Koi lifespan|40|4|years|m
How many hours a day do giraffes sleep, roughly?|Giraffe sleep|4.6|5|hours|m
How many hours a day does a brown bat sleep, roughly?|Bat sleep|20|4|hours|m
How many hours a day do wild elephants sleep, roughly?|Wild elephant sleep|2|4|hours|m
How many kilometers can a camel travel in a day across desert, roughly?|Camel day trek|40|5|km|m
How many liters of water can a thirsty camel drink in one go, roughly?|Camel drink|135|4|liters|m
How long can a camel go without water, in days, roughly?|Camel without water|15|4|days|m
How many babies (puppies) are in an average dog litter, roughly?|Dog litter|6|3|puppies|m
How many kittens are in an average cat litter, roughly?|Cat litter|4|3|kittens|m
How many piglets are in an average pig litter, roughly?|Pig litter|11|4|piglets|m
How many eggs does a hen lay per year, on average for modern laying breeds?|Eggs per hen|300|3|eggs|m
How many days does a chicken egg take to hatch?|Chicken egg incubation|21|3|days
How many days does a duck egg take to hatch, roughly?|Duck egg incubation|28|4|days|m
How many days does an emperor penguin egg take to hatch, roughly?|Emperor penguin incubation|65|4|days|m
How long is an elephant's trunk, in meters, roughly?|Elephant trunk|2|3|meters|m
How long are a giraffe's legs, in meters, roughly?|Giraffe legs|1.8|4|meters|m
How many liters of milk can a blue whale produce in a day, roughly?|Blue whale milk|200|5|liters|m
How long is a blue whale's heart, in meters, roughly (height)?|Blue whale heart size|1.5|5|meters|m
How many pounds of krill can a blue whale eat in a day, in tonnes, roughly?|Blue whale krill|4|4|tonnes|m
How long is the gestation of a Komodo dragon egg, in months, roughly?|Komodo egg incubation|8|5|months|m
How many ink sacs... skip|x|0|9|x
How many times a minute does a resting horse's heart beat, roughly?|Horse heart rate|36|4|bpm|m
How many times a minute does a mouse's heart beat, roughly?|Mouse heart rate|600|4|bpm|m
How many times a minute does a blue whale's heart beat when diving, at its lowest?|Blue whale heart rate|2|4|bpm|m
""")

B("Sports", "Jersey numbers", """
What jersey number did Michael Jordan wear for most of his Bulls career?|Jordan's number|23|1|number
What jersey number did Wayne Gretzky wear?|Gretzky's number|99|1|number
What jersey number did Babe Ruth wear for the Yankees?|Babe Ruth's number|3|3|number
What number did Pelé wear for Brazil?|Pelé's number|10|1|number
What jersey number did Tom Brady wear?|Brady's number|12|2|number
What jersey number did Peyton Manning wear?|Peyton Manning's number|18|3|number
What jersey number did Jackie Robinson wear, now retired across MLB?|Jackie Robinson's number|42|1|number
What jersey number did Derek Jeter wear?|Jeter's number|2|3|number
What jersey number did Larry Bird wear?|Larry Bird's number|33|3|number
What jersey number did Magic Johnson wear?|Magic Johnson's number|32|3|number
What jersey number did Bill Russell wear, now retired across the NBA?|Bill Russell's number|6|3|number
What jersey number did Joe Montana wear with the 49ers?|Joe Montana's number|16|3|number
What jersey number did Jerry Rice wear with the 49ers?|Jerry Rice's number|80|3|number
What jersey number did Walter Payton wear?|Walter Payton's number|34|4|number
What jersey number did Mickey Mantle wear?|Mickey Mantle's number|7|3|number
What jersey number did Lou Gehrig wear?|Lou Gehrig's number|4|4|number
What jersey number did Ted Williams wear?|Ted Williams's number|9|4|number
What shirt number did David Beckham wear at Manchester United?|Beckham's number|7|2|number
What jersey number does Stephen Curry wear?|Curry's number|30|2|number
What jersey number did Dennis Rodman wear for the Bulls?|Rodman's number|91|4|number
What car number did Dale Earnhardt Sr. drive?|Earnhardt's car|3|3|number
What car number did Richard Petty drive?|Petty's car|43|4|number
What race number did Valentino Rossi use?|Rossi's number|46|3|number
What race number does Lewis Hamilton use in F1?|Hamilton's number|44|2|number
What jersey number did Kobe Bryant wear first, before switching to 24?|Kobe's first number|8|2|number
What jersey number did Shaquille O'Neal wear for the Lakers?|Shaq's Lakers number|34|3|number
What jersey number did Lionel Messi wear for most of his Barcelona career?|Messi's Barcelona number|10|1|number
What jersey number did Sidney Crosby wear?|Crosby's number|87|3|number
What jersey number did Mario Lemieux wear?|Lemieux's number|66|4|number
What jersey number did Bobby Orr wear?|Bobby Orr's number|4|4|number
""")

B("Sports", "Sports records", """
How many consecutive games did Joe DiMaggio hit safely in his record 1941 streak?|DiMaggio's streak|56|2|games
How many consecutive games did Cal Ripken Jr. play?|Ripken's streak|2632|3|games
How many career stolen bases did Rickey Henderson have?|Henderson steals|1406|4|steals
How many career strikeouts did Nolan Ryan record?|Nolan Ryan strikeouts|5714|4|strikeouts
How many no-hitters did Nolan Ryan throw?|Nolan Ryan no-hitters|7|3|no-hitters
How many career wins did Cy Young record?|Cy Young wins|511|3|wins
How many home runs did Barry Bonds hit in his record 2001 season?|Bonds's 2001 home runs|73|2|home runs
How many career hits did Pete Rose record?|Pete Rose hits|4256|3|hits
How many points per game did Wilt Chamberlain average in 1961-62?|Wilt's scoring average|50.4|4|points per game
How many career rushing yards did Emmitt Smith gain?|Emmitt Smith rushing yards|18355|4|yards
How many career receiving yards did Jerry Rice gain?|Jerry Rice receiving yards|22895|4|yards
How many career touchdown passes did Tom Brady throw (regular season)?|Brady TD passes|649|3|touchdowns
How many World Cup goals did Miroslav Klose score, the record?|Klose World Cup goals|16|3|goals
How many goals did Just Fontaine score at the 1958 World Cup, the single-tournament record?|Fontaine's 1958 goals|13|3|goals
How many World Cup matches has Lionel Messi played, the record (through 2022)?|Messi World Cup matches|26|4|matches
How old was Pelé when he won his first World Cup?|Pelé's first World Cup age|17|3|years
How many career NHL points did Wayne Gretzky score?|Gretzky points|2857|4|points
How many career NHL assists did Wayne Gretzky record?|Gretzky assists|1963|4|assists
How many Stanley Cups have the Montreal Canadiens won?|Canadiens' Cups|24|3|Cups
How many NBA titles have the Boston Celtics won (through 2025)?|Celtics titles|18|3|titles|h|2025
How many NBA titles have the Los Angeles Lakers won (through 2025)?|Lakers titles|17|3|titles|h|2025
How many World Series titles have the New York Yankees won (through 2025)?|Yankees titles|27|3|titles|h|2025
How many Super Bowls have the Pittsburgh Steelers won (through 2025)?|Steelers Super Bowls|6|2|Super Bowls|h|2025
How many league titles have Manchester United won in the Premier League era?|Man United Premier League titles|13|3|titles
How many English top-flight titles has Manchester United won?|Man United league titles|20|3|titles
How many European Cups/Champions League titles has Real Madrid won (through 2025)?|Real Madrid European Cups|15|3|titles|h|2025
How many Wimbledon singles titles did Roger Federer win?|Federer Wimbledons|8|2|titles
How many Wimbledon singles titles did Martina Navratilova win?|Navratilova Wimbledons|9|3|titles
How many French Open titles did Rafael Nadal win?|Nadal French Opens|14|2|titles
How many Masters titles has Tiger Woods won?|Tiger's Masters|5|3|titles
How many Masters titles did Jack Nicklaus win?|Nicklaus's Masters|6|3|titles
How many international centuries did Sachin Tendulkar score?|Tendulkar centuries|100|2|centuries
What was Don Bradman's Test batting average?|Bradman's average|99.94|2|average
How many Formula One world titles did Michael Schumacher win?|Schumacher titles|7|2|titles
How many Formula One world titles has Lewis Hamilton won?|Hamilton titles|7|2|titles
How many Tour de France wins is the record (shared by four riders)?|Tour record wins|5|3|wins
By how many lengths did Secretariat win the 1973 Belmont Stakes?|Secretariat's margin|31|3|lengths
How old was Tom Brady at his final Super Bowl win?|Brady's last Super Bowl age|43|3|years
How old was George Foreman when he regained the heavyweight title in 1994?|Foreman's comeback age|45|3|years
How old was Jack Nicklaus when he won the 1986 Masters?|Nicklaus 1986 age|46|3|years
How old was Phil Mickelson when he won the 2021 PGA Championship?|Mickelson's oldest major|50|3|years
How old was Lionel Messi when he debuted for Barcelona's first team?|Messi's debut age|17|3|years
How old was LeBron James when he was drafted?|LeBron's draft age|18|2|years
How old was Kobe Bryant when he was drafted?|Kobe's draft age|17|3|years
How old was Michael Phelps at his first Olympics (Sydney 2000)?|Phelps's first Olympics|15|4|years
How old was Tiger Woods when he won the 1997 Masters?|Tiger's 1997 age|21|3|years
How old was Bobby Fischer when he first won the US Chess Championship?|Fischer's first title|14|4|years
How long is the longest NFL field goal (Justin Tucker, 2021), in yards?|Tucker's field goal|66|3|yards
How fast was Usain Bolt's top speed during his 9.58 race, in km/h, roughly?|Bolt's top speed|44.7|4|km/h|m
How many consecutive matches did Arsenal's "Invincibles" go unbeaten in the league?|Arsenal unbeaten run|49|3|matches
How many points did Manchester City set as the Premier League record in 2017-18?|City's record points|100|2|points
How many goals did Erling Haaland score in his record 2022-23 Premier League season?|Haaland's record|36|3|goals
How many consecutive NBA titles did the Boston Celtics win from 1959 to 1966?|Celtics' streak|8|3|titles
How many Olympic gold medals did Larisa Latynina win?|Latynina golds|9|4|golds
How many Olympic medals did Larisa Latynina win in total?|Latynina medals|18|4|medals
How many Olympic gold medals has Simone Biles won (through Paris 2024)?|Biles golds|7|3|golds
How many perfect 10s did Nadia Comăneci score at the 1976 Olympics?|Comăneci's 10s|7|4|perfect 10s
How many consecutive matches did Novak Djokovic... skip|x|0|9|x
How many weeks did Novak Djokovic spend at world No. 1, the record?|Djokovic weeks at No. 1|428|4|weeks|m
How many Grand Slam singles titles did Margaret Court win?|Margaret Court Slams|24|3|titles
How many career knockouts did Mike Tyson have?|Tyson knockouts|44|4|knockouts
How many professional wins did Muhammad Ali have?|Ali's wins|56|4|wins
How many consecutive Olympic golds did Usain Bolt win in the 100m?|Bolt 100m golds|2|3|golds
How long is the longest home run ever measured by Statcast-era tracking, roughly, in feet?|Longest Statcast home run|505|5|feet|m
""")

B("Sports", "Rules & equipment", """
How many seconds is the NBA shot clock?|NBA shot clock|24|1|seconds
How many minutes is an NBA quarter?|NBA quarter|12|1|minutes
How far is the free-throw line from the backboard, in feet?|Free-throw distance|15|2|feet
How many teams are in the NCAA men's basketball tournament?|March Madness field|68|2|teams
How many players are on an NFL active roster (game-day max, 53-man roster)?|NFL roster|53|3|players
How many regular-season games does each NFL team play (since 2021)?|NFL season length|17|2|games
How many points is a safety worth in American football?|Safety points|2|2|points
How many regular-season games does each MLB team play?|MLB season length|162|2|games
How far apart are the bases in baseball, in feet?|Base distance|90|2|feet
How many minutes of extra time are played in a soccer knockout match (total)?|Extra time|30|2|minutes
How many penalty kicks does each team take in the initial round of a shootout?|Shootout kicks|5|2|kicks
How many yellow cards add up to a red card in one soccer match?|Yellows for a red|2|1|cards
How many periods are in an NHL game (regulation)?|Hockey periods|3|1|periods
How many players does each team have on the ice in hockey, including the goalie?|Hockey players on ice|6|1|players
What is the diameter of a hockey puck, in inches?|Hockey puck|3|3|inches
What is the maximum weight of a golf ball, in grams?|Golf ball weight|45.93|4|grams
How many points does a Formula One race winner get?|F1 win points|25|2|points
How long is the Kentucky Derby, in furlongs?|Kentucky Derby distance|10|4|furlongs
How tall is Fenway Park's Green Monster, in feet?|Green Monster|37|3|feet
How many seats does Wimbledon's Centre Court have, roughly?|Centre Court capacity|15000|4|seats|m
How many balls are bowled in a cricket over?|Balls per over|6|1|balls
How many rounds are in a championship boxing bout?|Title fight rounds|12|1|rounds
How many sets are played at most in a men's Grand Slam singles match?|Men's Slam sets|5|1|sets
How many points do you need to win a standard tennis tiebreak?|Tiebreak points|7|2|points
What is the par for the Augusta National course at the Masters?|Augusta par|72|3|strokes
How many players are on a volleyball team on court?|Volleyball team|6|1|players
How many players are on a water polo team in the water, including the goalie?|Water polo team|7|3|players
How many players are on a netball team on court?|Netball team|7|3|players
How many players are on a baseball team's field on defense?|Baseball fielders|9|1|players
How many feet high is a volleyball net for men, roughly (2.43 m)?|Men's volleyball net|8|4|feet
How high is the crossbar on an American football goalpost, in feet?|Goalpost crossbar|10|3|feet
How long is an Olympic-size swimming pool lane rope... skip|x|0|9|x
How many minutes long is a rugby union match (two halves)?|Rugby match length|80|2|minutes
How many points is a try worth in rugby union?|Rugby try|5|2|points
How many points is a try worth in rugby league?|Rugby league try|4|3|points
How many points is a touchdown conversion kick (extra point) worth?|Extra point|1|1|points
How many points is a goal worth in Australian rules football?|Aussie rules goal|6|3|points
How many players are on the court for each team in basketball?|Basketball players|5|1|players
How many arrows does an Olympic archer shoot in a ranking round?|Archery ranking round|72|4|arrows
How far is the target from the archer in Olympic archery, in meters?|Olympic archery distance|70|3|meters
How many events are in the Olympic decathlon... (in the women's heptathlon)?|x|0|9|x
How many judges score an Olympic figure skating program on the technical panel? skip|x|0|9|x
How heavy is a standard men's Olympic barbell, in kilograms?|Olympic barbell|20|2|kg
How long is a standard bowling lane from foul line to head pin, in feet?|Bowling lane length|60|4|feet
How many players are in a polo team?|Polo team|4|3|players
How many players are in a curling team?|Curling team|4|3|players
How many stones does each team throw per end in curling?|Curling stones per team|8|3|stones
How long is a curling sheet, in meters, roughly?|Curling sheet length|45|5|meters|m
How long is a sumo dohyō ring's diameter, in meters?|Sumo ring diameter|4.55|5|meters
How many grand sumo tournaments (honbasho) are held each year?|Sumo tournaments|6|4|tournaments
How many days does a top-division sumo tournament last?|Sumo tournament length|15|4|days
""")

B("Sports", "Sports years", tmpl="In what year {}?", rows="""
did Michael Jordan first retire from the NBA|Jordan's first retirement|1993|3
did Tiger Woods complete the "Tiger Slam"|Tiger Slam|2001|4
did Wayne Gretzky get traded to the Los Angeles Kings|Gretzky trade|1988|3
did LeBron James announce "The Decision"|The Decision|2010|2
did Kobe Bryant score 81 points in a game|Kobe's 81|2006|3
did Usain Bolt retire|Bolt retires|2017|3
did Serena Williams win her last Grand Slam title|Serena's last Slam|2017|3
did Roger Federer retire|Federer retires|2022|2
did Lionel Messi win the World Cup|Messi's World Cup|2022|1
did Tom Brady retire for good|Brady retires|2023|2
did Simone Biles first win the all-around world title|Biles's first world title|2013|4
did Mike Tyson bite Evander Holyfield's ear|Tyson bite|1997|3
did Jesse Owens... skip|x|0|9
""")

B("Animals", "Animal facts", """
How many legs does a spider have?|Spider legs|8|1|legs
How many legs does a scorpion have?|Scorpion legs|8|2|legs
How many species of rhinoceros are there?|Rhino species|5|3|species
How many species of elephant are there?|Elephant species|3|3|species
How many species of zebra are there?|Zebra species|3|3|species
How many species of great ape are there, including humans?|Great ape species|8|4|species
How many species of hippopotamus are there?|Hippo species|2|3|species
How many species of camel are there?|Camel species|3|4|species
How many species of manatee are there?|Manatee species|3|4|species
How many species of sea turtle are there?|Sea turtle species|7|3|species
How many species of true kangaroo are there?|Kangaroo species|4|4|species
How many teeth does an adult pig have?|Pig teeth|44|4|teeth
How many stomach chambers does a camel have?|Camel stomach|3|4|chambers
How many arms can a sunflower sea star have, at most?|Sunflower sea star arms|24|5|arms
How many years does the longest periodical cicada brood spend underground?|Cicada long cycle|17|3|years
How many years does the shorter periodical cicada brood spend underground?|Cicada short cycle|13|4|years
How many eggs does an emperor penguin lay each season?|Emperor penguin eggs|1|2|eggs
How many chromosomes do dogs have?|Dog chromosomes|78|4|chromosomes
How many chromosomes do cats have?|Cat chromosomes|38|4|chromosomes
How many chromosomes do chimpanzees have?|Chimp chromosomes|48|4|chromosomes
How many chromosomes do horses have?|Horse chromosomes|64|5|chromosomes
How many chromosomes does a fruit fly (Drosophila) have?|Fruit fly chromosomes|8|5|chromosomes
How old was Ming the clam, the oldest individual animal ever aged, in years?|Ming the clam|507|4|years
How many eyes does a box jellyfish have?|Box jellyfish eyes|24|4|eyes
How many horns does a Jackson's chameleon (male) have?|Jackson's chameleon horns|3|4|horns
How many horns does a black rhino have?|Black rhino horns|2|2|horns
How many digits does a giant panda's front paw have, counting its "pseudo-thumb"?|Panda paw digits|6|4|digits
How many gill slits do most sharks have on each side?|Shark gill slits|5|3|gill slits
How long was Medusa, the longest snake ever kept in captivity, in meters?|Medusa the python|7.67|4|meters
How tall was Big Jake, the tallest horse on record, in centimeters?|Big Jake's height|210|4|cm
How tall was Zeus, the tallest dog on record, in centimeters?|Zeus the dog's height|111.8|4|cm
How tall was Pearl, the shortest living dog on record in 2023, in centimeters?|Pearl the dog's height|9.14|5|cm
In what year did the last known thylacine (Tasmanian tiger) die?|Last thylacine|1936|3|year
In what year was the last widely accepted sighting of a dodo?|Last dodo sighting|1662|4|year
In what year was the giant panda moved from endangered to vulnerable?|Panda downgraded|2016|4|year
How many toes does an elephant have on each front foot?|Elephant toes|5|4|toes
""")

# Accuracy-pass decisions, keyed by a question's short label.
# value None = drop the question; a number = corrected answer; a dict = field changes.
# Every entry was reviewed in the 2026-11-30 accuracy pass.
DROP = """Area of China|Area of United States|Area of Bahrain|Area of Monaco|Neighbors of Serbia|Neighbors of Spain|Neighbors of Israel|Neighbors of Jordan
Gallium boiling point|Carbon density|Sulfur density|Dead Sea depth|Mount Etna|Black Death deaths|Appian Way length|Hannibal's army|Versailles signatories
Breaths per minute|Taste buds|Longest snake|Saguaro height|Whale call distance|Hubble altitude|Shakespeare plays|Van Gogh sales|Stayin' Alive tempo
Golf ball dimples|Longest Statcast home run|Stonehenge tallest stone|Holstein milk|LEGO bricks per year|Elden Ring main story|Hot Wheels made|THX Deep Note
Giraffe tongue|Cat litter|Dog litter|Eggs per hen|Elephant trunk|Galápagos tortoise lifespan|Ant strength|Cat sleep|Elephant daily food
Elephant shoulder height|Emperor penguin height|Greyhound speed|Ostrich speed|Elephant weight|Giraffe height|Koala sleep|Komodo dragon length
Bald eagle feathers|Cat tail bones|Crocodile teeth|Hedgehog spines|Horse teeth|Narwhal tusk|Adult mayfly life|Bat sleep|Blue whale krill
Camel drink|Camel without water|Giraffe legs|Horse heart rate|Koi lifespan|Mouse heart rate|Mouse lifespan|Parrot lifespan|Pig litter|Queen bee lifespan
Wild elephant sleep|Worker bee lifespan|Black mamba speed|Capybara weight|Cat species|Condor wingspan|Flea jump|Grizzly speed|Hippo speed
Hummingbird species|Kangaroo jump|Kangaroo speed|Newborn panda|Ostrich height|Owl species|Panda bamboo|Parrot species|Polar bear weight
Primate species|Shark species|Silverback weight|Snake species|Whale shark length|Swan neck vertebrae|Blue whale heart size|Camel day trek
UNO deck|Madagascar area|Liquid nitrogen boils|First Harry Potter film|Gangnam Style viral|Shopify|"Take On Me"|"Toxic" (Britney Spears)|The Night Watch width|Shanghai Maglev speed|Model T price|Ant species|Crocodilian species|Cuckoo eggs|Sea turtle rest dive|Sea turtle season|Tardigrade dry survival|Cheetah top speed"""
FIX = {
    "Area of Philippines": 300000,
    "Neighbors of China": 14,
    "Gold boiling point": 2856,
    "Barium density": 3.51,
    "Curling sheet length": 45.72,
    "Atmospheric CO2": 424.6,
    "Men's volleyball net": 2.43,
}
TEXT = {
    "Men's volleyball net": "How high is the net in men's volleyball, in meters?",
    "Atmospheric CO2": "What was the average CO2 concentration at Mauna Loa in 2024, in parts per million?",
    "GTA V sales": "How many copies of Grand Theft Auto V had been sold by May 2025, in millions?",
    "AKC breeds": "How many breeds were counted in the American Kennel Club's 2025 popularity rankings?",
    "Neighbors of France": "How many countries share a land border with mainland (metropolitan) France?",
}
# reviewed and kept: promote to high confidence (canonical figure confirmed)
WEB_CHECKED = {"Atmospheric CO2", "GTA V sales", "AKC breeds", "Tamagotchi sales", "Minecraft sales"}

// Pre-watch study material for each film: a short reading about the idea of the
// film, and the most important words with meanings and example sentences.
// Keyed by YouTube video id — ids must match the MOVIES array in FreeMovies.tsx.

export type MovieVocabWord = {
  word: string;
  meaning: string;
  example: string;
};

export type MovieStudy = {
  idea: string; // one-line idea, shown as the reading heading
  reading: string[]; // short paragraphs about the idea of the film
  vocab: MovieVocabWord[];
};

export const MOVIE_STUDY: Record<string, MovieStudy> = {
  "4jx0qMG_0ss": {
    idea: "Eight dreams, one quiet look at life and nature",
    reading: [
      "This film is not one story. It is eight short dreams from the mind of the famous Japanese director Akira Kurosawa. In each dream, a man walks into a different world: a sunny village, a dark tunnel, a snowy mountain, a field of flowers.",
      "Some dreams are beautiful and calm. Some are frightening, because they are about war and about the damage people do to nature. Together, they ask a simple question: what do we remember, and what do we fear, when we close our eyes?",
      "There is very little talking in this film. Watch the pictures, the colours and the music — the images tell the story. It is a slow film, so relax and let it carry you.",
    ],
    vocab: [
      { word: "dream", meaning: "the pictures and stories in your mind while you sleep", example: "Last night I had a strange dream about the sea." },
      { word: "nightmare", meaning: "a very frightening dream", example: "The war scenes in the film feel like a nightmare." },
      { word: "blossom", meaning: "the flowers of a tree, especially fruit trees", example: "The orchard was full of pink blossom." },
      { word: "storm", meaning: "very bad weather with strong wind and rain", example: "The children hide from the storm in the dream." },
      { word: "tunnel", meaning: "a long hole through a hill or under the ground", example: "The soldier walks through a dark tunnel." },
      { word: "nature", meaning: "the world of trees, animals, rivers and mountains", example: "The film asks people to respect nature." },
    ],
  },
  E21hRISkLBA: {
    idea: "A newspaper editor fights to win back his star reporter — who is also his ex-wife",
    reading: [
      "Hildy Johnson is the best reporter in the city, and she has just told her boss — and ex-husband — that she is leaving the newspaper to marry a quiet, calm man. Her boss Walter does not accept this. He wants Hildy back, at the desk and in his life.",
      "Then a man is sentenced to death for killing a policeman, and Hildy is the last person who interviews him. When the man escapes, Walter sees his chance: if Hildy writes this story, she will never leave. The film races through phone calls, tricks and fast talking, and it is famous for having some of the fastest dialogue ever recorded.",
      "The English here is quick, clever and very American. This is a hard film for listening — but perfect if you want to train your ears.",
    ],
    vocab: [
      { word: "editor", meaning: "the person in charge of a newspaper", example: "Walter Burns is the editor of the paper." },
      { word: "reporter", meaning: "a journalist who finds and writes the news", example: "Hildy is the best reporter in the city." },
      { word: "divorce", meaning: "the legal end of a marriage", example: "They got a divorce last year, but still work together." },
      { word: "trial", meaning: "the court process to decide if someone is guilty", example: "The trial of the accused man starts tomorrow." },
      { word: "escape", meaning: "to get away from a place where you are held", example: "The prisoner escapes from the jail." },
      { word: "convince", meaning: "to make someone believe or agree with you", example: "Walter tries to convince Hildy to stay." },
      { word: "quit", meaning: "to leave your job", example: "She wants to quit and get married." },
    ],
  },
  FC6jFoYm3xs: {
    idea: "The original vampire film — a shadow that steals the lives of a town",
    reading: [
      "A young man travels to a far, lonely castle in the Carpathian mountains to sell a house to a strange, silent count. The people in the valley warn him: do not go. He goes anyway.",
      "The count is Count Orlok — the first vampire in cinema. He travels by ship, in a box of earth, and where he goes, illness and death follow. The young man's wife begins to dream strange dreams, and she discovers the one thing that can stop the creature.",
      "This is a silent film from 1922, so you watch it — the faces, the shadows, the long fingernails. The shadows do most of the acting, and they are still frightening today.",
    ],
    vocab: [
      { word: "vampire", meaning: "a creature from stories that drinks people's blood", example: "Count Orlok is the most famous vampire in film history." },
      { word: "castle", meaning: "a large old fortified building where nobles lived", example: "The vampire lives in a lonely castle in the mountains." },
      { word: "shadow", meaning: "the dark shape made when light is blocked", example: "The shadow on the wall climbs the stairs by itself." },
      { word: "silent", meaning: "without sound; a film without spoken words", example: "Nosferatu is a silent film from 1922." },
      { word: "plague", meaning: "a serious illness that spreads through a whole town", example: "A plague follows the ship into the city." },
      { word: "cure", meaning: "a medicine or way to end an illness", example: "A willing sacrifice is the only cure." },
    ],
  },
  Q9hFQDNyTCU: {
    idea: "A city of the future, divided between the machines above and the workers below",
    reading: [
      "Metropolis is a huge city of the future. Above the ground live the rich, in gardens and towers. Below, in the dark, workers run the machines for ten hours a day, like parts of the machines themselves.",
      "Freder is the son of the man who owns the city. When he sees a beautiful woman from below, Maria, he follows her into the workers' world and sees the truth with his own eyes. His father, afraid of losing control, asks a scientist to build a machine-woman in Maria's shape — a robot to trick the workers.",
      "Made in 1927, this silent film imagined skyscrapers, robots and crowds decades before they existed. It is one of the most influential science-fiction films ever made.",
    ],
    vocab: [
      { word: "machine", meaning: "a device with moving parts that does work", example: "The workers feed the giant machines all day." },
      { word: "worker", meaning: "a person who does physical labour", example: "The workers live deep under the city." },
      { word: "factory", meaning: "a building where goods are made", example: "The factory floors are dark and noisy." },
      { word: "underground", meaning: "below the surface of the ground", example: "The workers live underground, away from the sun." },
      { word: "robot", meaning: "a machine made to look and act like a person", example: "The scientist builds a robot in Maria's shape." },
      { word: "rebellion", meaning: "an organised fight against those in power", example: "The robot pushes the workers towards rebellion." },
    ],
  },
  _QmMHu1mhLE: {
    idea: "A cinema projectionist who dreams of being a detective — and gets inside the film",
    reading: [
      "Sherlock Jr. is a young man who works in a cinema, showing films to the audience. In his free time he studies to be a detective, like the famous Sherlock Holmes. But he is clumsy, and a rival frames him for stealing from the girl's father.",
      "While showing a film, he falls asleep and dreams that he walks right into the movie on the screen. This is the film's most famous idea — a man standing inside the film, catching a thief. When he wakes, he solves the real crime the same way.",
      "Buster Keaton did all his own stunts, with no safety ropes. Every trick you see was real. It is a silent comedy, so all you need to do is watch — and laugh.",
    ],
    vocab: [
      { word: "detective", meaning: "a person whose job is to solve crimes", example: "He dreams of becoming a famous detective." },
      { word: "audience", meaning: "the people watching a film or show", example: "The audience laughs at every trick." },
      { word: "steal", meaning: "to take something that is not yours", example: "Someone is trying to steal from her father." },
      { word: "blame", meaning: "to say that a person caused something bad", example: "His rival blames him for the theft." },
      { word: "screen", meaning: "the surface where a film is shown", example: "He literally walks into the movie screen." },
      { word: "clue", meaning: "a piece of information that helps solve a mystery", example: "He follows the clues to the real thief." },
    ],
  },
  IP0KB2XC29o: {
    idea: "A fairground hypnotist, his sleepwalking servant, and a town full of questions",
    reading: [
      "At a small fairground, Dr Caligari presents his star act: a sleepwalker called Cesare, who has slept in a box for twenty-five years. Caligari claims Cesare can answer questions about your future. One young man in the crowd asks, mockingly: how long will I live? 'Until dawn,' is the answer.",
      "That same night, the man is found dead. More attacks follow, always in the same strange style. A young student decides to follow Caligari and discover the truth — but the truth he finds is stranger than the murders.",
      "This 1920 silent film is famous for its painted, crooked sets — the walls tilt, the stairs twist, nothing looks real. The style was created to show a world seen through a troubled mind.",
    ],
    vocab: [
      { word: "hypnotist", meaning: "a person who puts people into a sleep-like trance", example: "Dr Caligari is a fairground hypnotist." },
      { word: "sleepwalk", meaning: "to walk around while asleep", example: "Cesare has slept and sleepwalked for twenty-five years." },
      { word: "murder", meaning: "the crime of killing a person on purpose", example: "The police investigate a series of murders." },
      { word: "fairground", meaning: "an outdoor place with rides and entertainment shows", example: "The show starts at the fairground." },
      { word: "asylum", meaning: "a hospital for people with serious mental illness", example: "The story leads to a quiet country asylum." },
      { word: "predict", meaning: "to say what will happen in the future", example: "Cesare can predict how long you will live." },
    ],
  },
  aI0tWZc8gP4: {
    idea: "A masked figure lives beneath the opera house — and demands to be heard",
    reading: [
      "At the Paris Opera House, strange things happen. A stage light falls. Notes arrive demanding money and a private box. The singers whisper about a ghost. In truth, it is the Phantom — a masked man who lives in the cellars below and has secretly taught the young singer Christine to sing beautifully.",
      "The Phantom loves Christine, and he wants her for himself. When she chooses another man, the Phantom takes her down into his underground world. Her friend Raoul must find her before it is too late.",
      "The 1925 film is remembered above all for Lon Chaney's face when the mask comes off — a moment so shocking that audiences screamed in 1925. It is a silent film with a grand, romantic style.",
    ],
    vocab: [
      { word: "phantom", meaning: "a ghost; something that is seen but not understood", example: "The staff whisper about the phantom of the opera." },
      { word: "mask", meaning: "a covering for the face", example: "The Phantom never removes his mask." },
      { word: "opera", meaning: "a play where the words are sung", example: "The story happens at the Paris Opera House." },
      { word: "cellar", meaning: "a room below the ground floor of a building", example: "He lives in the cellars under the building." },
      { word: "kidnap", meaning: "to take a person away by force", example: "The Phantom kidnaps Christine." },
      { word: "voice", meaning: "the sound a person makes when singing or speaking", example: "Her voice becomes famous overnight." },
    ],
  },
  tap67KjjPu8: {
    idea: "One wrong turn on a road trip, and a life falls apart",
    reading: [
      "Al Roberts is a piano player working in New York. His girlfriend is in Los Angeles, so he decides to hitchhike across the country to see her. On the road, a driver offers him a lift — and from that moment, everything goes wrong.",
      "A death. A swap of clothes and identities. A woman who knows too much. Step by step, an innocent man becomes the suspect in a story he cannot escape. The film is told by Al himself, looking back on a journey he wishes he had never made.",
      "This 1945 film noir is famous for its honest, clear narration — Al speaks directly to you in simple 1940s American English, which makes it excellent listening practice.",
    ],
    vocab: [
      { word: "hitchhike", meaning: "to travel by asking drivers for free rides", example: "Al hitchhikes across America to see his girlfriend." },
      { word: "give a lift", meaning: "to take someone somewhere in your car", example: "A driver gives him a lift at night." },
      { word: "accident", meaning: "something bad that happens without being planned", example: "One accident changes everything." },
      { word: "identity", meaning: "who a person is; their name and background", example: "He takes the dead man's identity." },
      { word: "suspect", meaning: "a person the police think committed a crime", example: "Now the police see him as a suspect." },
      { word: "fate", meaning: "the power that decides what happens to you", example: "He calls it a trick of fate." },
    ],
  },
  BhbPMf7Jz10: {
    idea: "A poisoned man has days to live — so he hunts his own killer",
    reading: [
      "Frank Bigelow, an accountant from a small town, takes a holiday in San Francisco. One night, in a jazz bar, he drinks a glass of beer. The next morning, a doctor gives him the terrible news: someone has poisoned him. There is no cure. He has perhaps two days to live.",
      "Frank could go home and say goodbye. Instead, he decides to spend his last days finding out who killed him — and why. The search leads him through hotel lobbies, missing documents, and a name he cannot understand: 'Mister Phillips'.",
      "D.O.A. means 'dead on arrival', and the film is a classic American thriller with crisp, clear dialogue that is easy to follow.",
    ],
    vocab: [
      { word: "poison", meaning: "a substance that can kill or harm a person", example: "Someone put poison in his drink." },
      { word: "cure", meaning: "a treatment that ends an illness", example: "There is no cure for this poison." },
      { word: "investigation", meaning: "the process of finding facts about a crime", example: "He starts his own investigation." },
      { word: "documents", meaning: "official papers that give information or proof", example: "A stolen bill of sale is the key document." },
      { word: "guilty", meaning: "having done something wrong or illegal", example: "He wants to know who is guilty before he dies." },
      { word: "homicide", meaning: "the killing of one person by another", example: "The detective says it is a homicide case." },
    ],
  },
  Z6FSseGGG3Y: {
    idea: "A war-crimes investigator finds a fugitive hiding as a beloved small-town citizen",
    reading: [
      "In 1946, a man climbs over a wall in Connecticut and leaves a message on the grave of a child. Not long after, a government agent arrives in the quiet town of Harper to investigate. He is looking for Franz Kindler, one of the minds behind the Holocaust — a man whose face almost nobody knows.",
      "Kindler has taken a new name. He teaches at a boys' school. He is about to marry the daughter of a local judge, and everyone in town trusts him. Step by step, the agent and the judge's daughter begin to see the truth behind the charming teacher.",
      "Orson Welles both directs and stars in this thriller, which was the first American feature film to show footage from the real concentration camps after the war.",
    ],
    vocab: [
      { word: "investigator", meaning: "a person who officially examines crimes or facts", example: "An investigator arrives to find the war criminal." },
      { word: "war criminal", meaning: "a person guilty of terrible crimes during war", example: "Kindler is one of the organisers of the Holocaust." },
      { word: "fugitive", meaning: "a person running from the law", example: "The fugitive hides in a quiet American town." },
      { word: "identity", meaning: "who a person is; their name and past", example: "He built a new identity as a teacher." },
      { word: "trust", meaning: "to believe that someone is honest and safe", example: "Everyone in town trusts him." },
      { word: "evidence", meaning: "facts or objects that prove something", example: "The clocks in the shop become important evidence." },
    ],
  },
  "4MBLJcr-dt0": {
    idea: "Gunmen take over a family's living room, waiting for a train that must not pass",
    reading: [
      "The Baron family lives in a small town called Suddenly. One afternoon, four men arrive at their door and say they are FBI agents. They are lying. They are killers, hired to shoot a presidential candidate who will pass through the town by train in a few hours.",
      "For a whole day, the family — a mother, her little son 'Pidge', and the uncle — are prisoners in their own living room. The leader of the gunmen, John Baron, is cold and bitter, and he talks while he waits. The tension builds with every phone call and every minute on the clock.",
      "The film is almost entirely dialogue in one room, which makes it excellent for listening practice. Frank Sinatra plays against type as the dangerous, wounded Baron.",
    ],
    vocab: [
      { word: "assassination", meaning: "the planned killing of an important person", example: "The gunmen plan an assassination by train." },
      { word: "plot", meaning: "a secret plan to do something harmful", example: "The plot depends on a passing train." },
      { word: "hostage", meaning: "a person held by force to make others obey", example: "The family are hostages in their own home." },
      { word: "gunman", meaning: "a man armed with a gun, ready to use it", example: "A gunman watches the door all day." },
      { word: "pretend", meaning: "to act as if something is true when it is not", example: "The men pretend to be FBI agents." },
      { word: "courage", meaning: "the ability to act when you are afraid", example: "The mother shows real courage." },
    ],
  },
  RmSdum4BMqI: {
    idea: "A man wrongly accused of murder runs across Scotland to clear his name",
    reading: [
      "Richard Hannay is an ordinary Canadian in London. One night, a neighbour — a spy who is being hunted — dies in his flat, and suddenly the police think Hannay is the killer. Now he must run: north to Scotland, by train and on foot, with both the police and the real spies chasing him.",
      "Every stranger he meets is either a friend or an enemy, and he cannot tell which. The trail leads to a music hall, to a country house, to a mysterious organisation with a name he cannot decode — 'The 39 Steps'.",
      "This is early Alfred Hitchcock, full of the ideas he used all his life: an innocent man, a chase, and the audience knowing things the hero does not. The English is clear British English from the 1930s.",
    ],
    vocab: [
      { word: "accused", meaning: "said to have committed a crime", example: "Hannay is accused of a murder he did not do." },
      { word: "innocent", meaning: "not guilty of a crime", example: "He must prove he is innocent." },
      { word: "spy", meaning: "a person who secretly collects information for a country", example: "The dead neighbour was a spy." },
      { word: "chase", meaning: "the act of running after someone", example: "The chase moves from London to the Scottish hills." },
      { word: "on the run", meaning: "trying to escape from the police", example: "He spends days on the run." },
      { word: "organisation", meaning: "a group of people working together for a purpose", example: "He cannot decode the name of the organisation." },
    ],
  },
  ZRzX4uxHU4k: {
    idea: "A store clerk climbs a twelve-storey building for a pay rise — and for the girl he loves",
    reading: [
      "Harold 'Safety Last' is a small-town boy who moves to Los Angeles to make money and a name for himself, so the girl he loves can join him. But his life in the big city is not going well — he works as a sales clerk in a department store and earns very little.",
      "When she visits, he pretends to be the store's manager. Then the owner announces a publicity idea: a 'human fly' will climb the outside of the twelve-storey building, and crowds will gather below. The professional climber has a problem with the police — so Harold, in the climber's coat, must make the climb himself, floor by floor, in one of the most famous sequences in film history.",
      "The final climb is real: Harold Lloyd did it himself on a real building, with only a hidden wire for safety. It is a silent comedy — funny, tense and unforgettable.",
    ],
    vocab: [
      { word: "clerk", meaning: "a person who serves customers or keeps records in a shop or office", example: "Harold works as a sales clerk." },
      { word: "climb", meaning: "to go up something using hands and feet", example: "He must climb the whole building." },
      { word: "skyscraper", meaning: "a very tall building", example: "The stunt takes place on a twelve-storey skyscraper." },
      { word: "stunt", meaning: "a dangerous action done for a film", example: "Harold Lloyd performed the stunt himself." },
      { word: "pretend", meaning: "to act as if something is true when it is not", example: "He pretends to be the manager." },
      { word: "crowd", meaning: "a large group of people together in one place", example: "A huge crowd watches from the street." },
    ],
  },
  eu0MxIWwIjc: {
    idea: "A stubborn riverboat man, his gentle son, and a storm that flattens a town",
    reading: [
      "Steamboat Bill is the gruff captain of a Mississippi riverboat. His son, William, arrives from Boston in a fancy beret and a ukulele — everything the old captain does not want in a son. The captain tries to make the boy into a proper boatman, with very little success.",
      "Then the great storm arrives. A cyclone destroys the town: houses fall, the river floods, and in the film's most famous moment the front wall of a house falls right onto William — who survives because the open window frame falls around him. He then rescues his father and his sweetheart from the water.",
      "Buster Keaton's stunts were real and dangerous. It is a silent comedy, full of visual jokes, and very easy to follow even without words.",
    ],
    vocab: [
      { word: "steamboat", meaning: "a boat driven by steam power", example: "Captain Sr. owns an old steamboat." },
      { word: "stubborn", meaning: "refusing to change your mind or actions", example: "The captain is stubborn and hard to please." },
      { word: "cyclone", meaning: "a very powerful rotating storm", example: "A cyclone destroys the whole town." },
      { word: "rescue", meaning: "to save someone from danger", example: "William rescues his father from the water." },
      { word: "collapse", meaning: "to fall down suddenly", example: "The front wall collapses around him." },
      { word: "expect", meaning: "to believe that something will happen", example: "The captain expects his son to be a real boatman." },
    ],
  },
  QJaXxY3citM: {
    idea: "An expedition travels to a lost plateau where dinosaurs still live",
    reading: [
      "The explorer Professor Challenger claims that dinosaurs are still alive on a high plateau in the Amazon. London laughs at him. But a wealthy man funds an expedition — Challenger, the hunter Roxton, a journalist named Malone, and the daughter of a missing scientist — and they set off for South America.",
      "On the plateau they find what Challenger promised: living pterodactyls, apes, and a prehistoric world untouched by time. When they bring a huge dinosaur back to London, it escapes — and the film ends with one of the first monster-attacks-a-city sequences in cinema history.",
      "Made in 1925, The Lost World created the visual effects style that led directly to King Kong. It is a silent adventure, told clearly in pictures.",
    ],
    vocab: [
      { word: "expedition", meaning: "a long organised journey to explore a place", example: "The team plans an expedition to the Amazon." },
      { word: "plateau", meaning: "a large flat area of high land", example: "The dinosaurs live on a hidden plateau." },
      { word: "explorer", meaning: "a person who travels to discover new places", example: "Professor Challenger is a famous explorer." },
      { word: "proof", meaning: "facts or objects that show something is true", example: "He wants real proof for London." },
      { word: "prehistoric", meaning: "from the time before written history", example: "The plateau is a prehistoric world." },
      { word: "escape", meaning: "to get free from a place or from control", example: "The dinosaur escapes into the city." },
    ],
  },
  mDOyPxSmIL0: {
    idea: "A shy flower-shop assistant grows a plant that demands to be fed",
    reading: [
      "Seymour Krelboynt works in a small flower shop on Skid Row, and he is in love with his colleague Audrey. His boss, Mr Mushnick, is about to close the failing shop. Then Seymour reveals his strange invention: a new kind of plant he found during an eclipse, which he names Audrey Junior.",
      "The plant brings customers back to the shop — but it is dying. Seymour discovers by accident that it wants blood. As the plant grows, it begins to talk, then to demand, and Seymour must decide how far he is willing to go to keep his success and win Audrey's heart.",
      "This 1960 black comedy was shot in two days, with dialogue recorded live on set — which gives it a loose, fast, very conversational feel that is fun to listen to.",
    ],
    vocab: [
      { word: "flower shop", meaning: "a store that sells flowers", example: "Seymour works in a small flower shop." },
      { word: "plant", meaning: "a living thing that grows in soil", example: "The plant grows faster than any other." },
      { word: "eclipse", meaning: "when one object in space hides another from view", example: "He found the seed during an eclipse." },
      { word: "demand", meaning: "to ask for something in a strong, forceful way", example: "The plant demands to be fed at night." },
      { word: "greedy", meaning: "wanting more and more of something", example: "The plant is never satisfied — it is greedy." },
      { word: "mistake", meaning: "something done wrong; an error", example: "Feeding the plant was his biggest mistake." },
    ],
  },
};

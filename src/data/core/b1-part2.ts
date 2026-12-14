import type { LessonData } from "../lessons";

export const b1Part2: Record<string, LessonData> = {
  "b1-11": {
    levelId: "b1",
    levelLabel: "B1 Intermediate",
    lessonNumber: 11,
    title: "People and places I know",
    description:
      "Describe people, things and places clearly using defining relative clauses with who, which, that, where and whose.",
    vocabulary: [
      { word: "neighbour", meaning: "a person who lives next to you or near you", example: "Our neighbour who lives upstairs always helps us carry the shopping.", emoji: "🏠", arabic: "جار" },
      { word: "colleague", meaning: "a person you work with", example: "My colleague who sits next to me speaks three languages.", emoji: "💼", arabic: "زميل في العمل" },
      { word: "acquaintance", meaning: "a person you know a little, but not well", example: "He isn't a close friend, just an acquaintance from the gym.", emoji: "🤝", arabic: "أحد المعارف" },
      { word: "childhood friend", meaning: "a friend you have known since you were a child", example: "Salma is a childhood friend who grew up on my street.", emoji: "🧒", arabic: "صديق الطفولة" },
      { word: "hometown", meaning: "the town or city where you were born or grew up", example: "Tanta is the hometown where my parents first met.", emoji: "🏡", arabic: "مسقط الرأس" },
      { word: "neighbourhood", meaning: "the area of a town around your home", example: "Smouha is a neighbourhood that has many cafés and parks.", emoji: "🏘️", arabic: "حيّ" },
      { word: "landmark", meaning: "a famous building or place that is easy to recognise", example: "The Citadel of Qaitbay is a landmark that every tourist visits.", emoji: "🏰", arabic: "معلم بارز" },
      { word: "owner", meaning: "the person something belongs to", example: "The owner of the bakery gives us free bread on Fridays.", emoji: "🔑", arabic: "مالك / صاحب" },
      { word: "recognise", meaning: "to know someone or something because you have seen them before", example: "I didn't recognise the man who waved at me in the street.", emoji: "👀", arabic: "يتعرّف على" },
      { word: "rely on", meaning: "to trust someone and depend on them", example: "She is the kind of friend you can always rely on.", emoji: "🫂", arabic: "يعتمد على" },
      { word: "generous", meaning: "happy to give money, time or help to other people", example: "My uncle is a generous man who helps everyone in the family.", emoji: "🎁", arabic: "كريم" },
      { word: "corner shop", meaning: "a small shop near your home that sells everyday things", example: "The corner shop where I buy milk stays open until midnight.", emoji: "🏪", arabic: "بقالة الحيّ" },
    ],
    dialogue: [
      { speaker: "Karim", text: "Who's the man who's standing next to you in this photo?" },
      { speaker: "Nour", text: "That's Mr Hassan, the teacher who taught me English at secondary school." },
      { speaker: "Karim", text: "And where is this? It looks like a café that's right on the sea." },
      { speaker: "Nour", text: "Yes, it's the café where we celebrated my graduation. It's in Stanley." },
      { speaker: "Karim", text: "Who's the girl whose bag is on the table?" },
      { speaker: "Nour", text: "That's Mariam. She's a childhood friend I've known since we were six." },
      { speaker: "Karim", text: "She looks familiar. Is she the one who works at the bank in Smouha?" },
      { speaker: "Nour", text: "No, that's her sister. Mariam is the one who studies medicine in Cairo." },
      { speaker: "Karim", text: "I see. And what's the building that's behind you?" },
      { speaker: "Nour", text: "That's the Bibliotheca Alexandrina, the library which looks like a giant sun." },
      { speaker: "Karim", text: "Is that the place where you used to study every weekend?" },
      { speaker: "Nour", text: "Exactly! It's a landmark that I'll always love." },
    ],
    grammar: {
      title: "Defining relative clauses: who, which, that, where, whose",
      explanation:
        "A defining relative clause gives information we need in order to know which person, thing or place we mean. Use who (or that) for people, which (or that) for things, where for places, and whose for possession. Put the clause straight after the noun, with no commas. When the relative pronoun is the object of the clause, we can leave it out: 'the book (that) I bought'. We cannot leave it out when it is the subject: 'the man who called' (not 'the man called'). Common mistake: do not add an extra pronoun. Say 'the city where I live', not 'the city where I live in it', and 'the girl who lives here', not 'the girl who she lives here'.",
      examples: [
        { sentence: "The woman who owns the corner shop is very generous.", note: "who = people; it is the subject here, so we cannot leave it out" },
        { sentence: "This is the phone which I bought in Cairo.", note: "which = things; it is the object, so 'the phone I bought' is also correct" },
        { sentence: "Alexandria is the city where I was born.", note: "where = places (it means 'in which')" },
        { sentence: "He's the colleague whose car broke down yesterday.", note: "whose = possession (his car)" },
        { sentence: "The film that we watched last night was boring.", note: "that can replace who or which in defining clauses" },
        { sentence: "Do you know anyone who speaks Italian?", note: "no commas in a defining relative clause" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "Who is Mr Hassan?", options: ["Nour's uncle", "the teacher who taught Nour English", "the owner of a café in Stanley", "Karim's colleague"], correct: 1 },
      { question: "Where did Nour celebrate her graduation?", options: ["at the library", "at a bank in Smouha", "at a café in Stanley", "at her old school"], correct: 2 },
      { question: "Who works at the bank in Smouha?", options: ["Mariam's sister", "Mariam", "Nour", "Mr Hassan"], correct: 0 },
      { question: "Why does Nour love the Bibliotheca Alexandrina?", options: ["Because she works there", "Because her sister studies there", "Because it is a new building", "Because she used to study there every weekend"], correct: 3 },
    ],
    grammarExercises: [
      { question: "The man ___ lives next door is a doctor.", options: ["which", "where", "who", "whose"], correct: 2 },
      { question: "This is the restaurant ___ we had koshari last week.", options: ["where", "who", "whose", "which"], correct: 0 },
      { question: "I have a friend ___ father is a pilot.", options: ["who", "that", "which", "whose"], correct: 3 },
      { question: "Which sentence is correct?", options: ["The bus I take it every morning is always late.", "The bus I take every morning is always late.", "The bus who I take every morning is always late.", "The bus where I take every morning is always late."], correct: 1 },
      { question: "In which sentence can you leave out the relative pronoun?", options: ["The girl who called you is my cousin.", "The shop which sells phones is closed.", "The book that I borrowed is very good.", "The man who lives here is generous."], correct: 2 },
      { question: "The phone ___ I bought last month has already stopped working.", options: ["who", "which", "where", "whose"], correct: 1 },
    ],
    examQuestions: [
      { question: "A person you work with is a ___.", options: ["neighbour", "acquaintance", "landmark", "colleague"], correct: 3 },
      { question: "The Citadel of Qaitbay is a famous ___ in Alexandria.", options: ["landmark", "hometown", "corner shop", "acquaintance"], correct: 0 },
      { question: "Is that the woman ___ son plays for the national team?", options: ["who", "whose", "which", "where"], correct: 1 },
      { question: "You can always ___ Omar. He never lets you down.", options: ["recognise", "own", "rely on", "visit"], correct: 2 },
      { question: "Tanta is the town ___ my grandparents live.", options: ["which", "who", "that", "where"], correct: 3 },
      { question: "I didn't ___ my old teacher because he had grown a beard.", options: ["rely on", "recognise", "celebrate", "own"], correct: 1 },
      { question: "Choose the correct sentence.", options: ["She's the friend who she helped me.", "That's the shop sells cheap phones.", "Those are the people we met in Dahab.", "This is the house where I grew up in it."], correct: 2 },
      { question: "He's very ___. He always pays for everyone's taameya.", options: ["generous", "local", "familiar", "busy"], correct: 0 },
    ],
    homeworkQuestions: [
      { question: "The café ___ we meet every Friday is near the Corniche.", options: ["who", "whose", "where", "which"], correct: 2 },
      { question: "My cousin is the one ___ works in Dubai.", options: ["where", "whose", "which", "who"], correct: 3 },
      { question: "A person you know a little but not well is ___.", options: ["a neighbour", "an acquaintance", "a childhood friend", "an owner"], correct: 1 },
      { question: "The student ___ phone rang in class was embarrassed.", options: ["whose", "who", "which", "that"], correct: 0 },
    ],
    reading: {
      title: "The Street Where I Grew Up",
      text:
        "Last month, Youssef went back to Moharam Bek, the neighbourhood in Alexandria where he spent his childhood. He had moved to Cairo for work ten years earlier, and he wanted to see if the street he remembered was still the same.\n\n" +
        "The first place he visited was the corner shop that stood at the end of the street. Uncle Sayed, the owner who used to give the children free sweets, was still sitting behind the counter. He was older and his hair was completely white, but Youssef recognised him immediately. At first Uncle Sayed didn't know who the tall young man in front of him was. Then he laughed and said, 'You're the boy whose football broke my window!'\n\n" +
        "Next, Youssef walked to the small school where he had learnt to read and write. The building which he remembered as huge now looked tiny. A new playground had replaced the dusty yard where he and his friends played every afternoon. He felt a little sad, but he was happy that the children who studied there now had a better place to play.\n\n" +
        "In the afternoon he met Karim, a childhood friend who still lived in the same building. They sat in the café where their fathers used to drink tea and play dominoes. Karim told him about the neighbours who had moved away and the new families who had arrived. 'The street has changed,' Karim said, 'but the people are still generous. If you need help, there is always someone you can rely on.'\n\n" +
        "Before he left, Youssef took a photo of the old balcony where his mother used to hang the washing. On the train back to Cairo, he looked at the photo for a long time. He realised that a hometown is not only a place. It is the people who remember you.",
      questions: [
        { question: "Why did Youssef go back to Moharam Bek?", options: ["to start a new job", "to see if his old street was still the same", "to buy a flat", "to visit his mother in hospital"], correct: 1 },
        { question: "Who is Uncle Sayed?", options: ["the owner of the corner shop", "Youssef's old teacher", "Karim's father", "a neighbour who moved away"], correct: 0 },
        { question: "Why did Uncle Sayed remember Youssef?", options: ["Youssef bought sweets every day.", "Youssef was his best customer.", "Youssef's football broke his window.", "Youssef helped him in the shop."], correct: 2 },
        { question: "How did the school look to Youssef now?", options: ["bigger than before", "exactly the same", "dirty and dusty", "much smaller than he remembered"], correct: 3 },
        { question: "What replaced the dusty yard?", options: ["a café", "a car park", "a new playground", "a corner shop"], correct: 2 },
        { question: "In paragraph 2, 'recognised' means ___.", options: ["forgot", "knew who he was", "was angry with", "talked to"], correct: 1 },
        { question: "Where did Youssef and Karim sit?", options: ["at the school", "at the train station", "in Uncle Sayed's shop", "in the café where their fathers drank tea"], correct: 3 },
        { question: "According to Karim, what has NOT changed?", options: ["The people are still generous.", "The old school building", "The families on the street", "The prices in the café"], correct: 0 },
        { question: "What did Youssef photograph before he left?", options: ["the corner shop", "the balcony where his mother hung the washing", "the new playground", "Karim and his family"], correct: 1 },
        { question: "What is the main idea of the last paragraph?", options: ["Trains to Cairo are slow.", "Youssef wants to move back immediately.", "A hometown is really about the people who remember you.", "Old photos are better than new ones."], correct: 2 },
      ],
    },
    listening: {
      transcript:
        "Hi Laila, it's Salma. I'm calling about Friday. The restaurant where we're having Farida's birthday dinner is the fish place that opened last month in Abu Qir. Do you remember the waiter who was so funny at Omar's party? He works there now! Also, can you bring the cake that you ordered from the bakery near your house? And please call Hassan, the guy whose car we're borrowing, and tell him to pick us up at seven. Thanks! Bye.",
      questions: [
        { question: "Whose birthday is it?", options: ["Farida's", "Salma's", "Laila's", "Omar's"], correct: 0 },
        { question: "What kind of restaurant is it?", options: ["a koshari restaurant", "a pizza place", "a café", "a fish restaurant"], correct: 3 },
        { question: "Who works at the restaurant now?", options: ["Hassan", "the funny waiter from Omar's party", "Laila's cousin", "the person who made the cake"], correct: 1 },
        { question: "What should Laila bring?", options: ["drinks", "flowers", "the cake she ordered", "a present"], correct: 2 },
        { question: "Why must Laila call Hassan?", options: ["to invite him to dinner", "to ask him to pick them up at seven", "to book a table", "to order the cake"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "Who is a person in your life that you can always rely on?", modelAnswer: "My older brother is the person I can always rely on. He's the one who helped me choose my university, and he always answers when I call.", emoji: "🫂" },
      { question: "What is a place in your city where you feel relaxed?", modelAnswer: "The Corniche is the place where I feel most relaxed. I like walking there in the evening when the sea breeze is cool.", emoji: "🌊" },
      { question: "Describe a landmark that visitors to Egypt should see.", modelAnswer: "Visitors should see the Bibliotheca Alexandrina, the library which looks like a giant sun. It's a building that mixes history and modern design.", emoji: "🏛️" },
    ],
    writingPrompt:
      "Write a paragraph of 100–120 words about your neighbourhood. Describe at least three people and three places using who, which, that, where and whose.",
    speakingPrompt:
      "Show a partner three photos on your phone and explain who the people are and where the places are, using a relative clause in every description.",
  },

  "b1-12": {
    levelId: "b1",
    levelLabel: "B1 Intermediate",
    lessonNumber: 12,
    title: "She said that…",
    description:
      "Report what other people said using said and told, changing tenses, pronouns and time words correctly.",
    vocabulary: [
      { word: "announce", meaning: "to tell a group of people something officially", example: "The manager announced that the office would close early.", emoji: "📢", arabic: "يُعلن" },
      { word: "mention", meaning: "to talk about something briefly", example: "She mentioned that she had visited Luxor last year.", emoji: "💬", arabic: "يذكر" },
      { word: "explain", meaning: "to make something clear so that people understand it", example: "The teacher explained that the exam would be online.", emoji: "🧑‍🏫", arabic: "يشرح" },
      { word: "complain", meaning: "to say that you are not happy about something", example: "My father complained about the noise from the street.", emoji: "😤", arabic: "يشتكي" },
      { word: "admit", meaning: "to agree that something bad is true, often about yourself", example: "Omar admitted that he had forgotten my birthday.", emoji: "🙇", arabic: "يعترف" },
      { word: "promise", meaning: "to say that you will certainly do something", example: "He promised that he would call me after work.", emoji: "🤞", arabic: "يَعِد" },
      { word: "rumour", meaning: "a story that people tell but that may not be true", example: "There's a rumour that our school is getting a new swimming pool.", emoji: "🗣️", arabic: "إشاعة" },
      { word: "confirm", meaning: "to say that something is definitely true or will happen", example: "The airline confirmed that our flight was on time.", emoji: "✅", arabic: "يؤكّد" },
      { word: "deadline", meaning: "the last day or time by which you must finish something", example: "The deadline for the project is next Sunday.", emoji: "📅", arabic: "الموعد النهائي" },
      { word: "manager", meaning: "the person in charge of a company, department or team", example: "Our manager told us that we were doing a great job.", emoji: "👔", arabic: "مدير" },
      { word: "apologise", meaning: "to say that you are sorry", example: "The waiter apologised because our food was late.", emoji: "🙏", arabic: "يعتذر" },
      { word: "gossip", meaning: "talk about other people's private lives, often unkind or untrue", example: "I don't like listening to gossip about my classmates.", emoji: "🤫", arabic: "نميمة / قيل وقال" },
    ],
    dialogue: [
      { speaker: "Ahmed", text: "Laila, you missed the meeting this morning. Mr Karim announced some big news." },
      { speaker: "Laila", text: "Really? What did he say?" },
      { speaker: "Ahmed", text: "He said that the company was opening a new branch in Cairo." },
      { speaker: "Laila", text: "Wow! Did he say when?" },
      { speaker: "Ahmed", text: "He told us it would open in March. He also said they needed five people to move there." },
      { speaker: "Laila", text: "Did anyone volunteer?" },
      { speaker: "Ahmed", text: "Omar did. He said he had always wanted to live in Cairo." },
      { speaker: "Laila", text: "That's funny. Last week he told me he hated the traffic there!" },
      { speaker: "Ahmed", text: "Ha! Then he admitted that the salary was the real reason." },
      { speaker: "Laila", text: "Did Mr Karim mention the deadline for the report?" },
      { speaker: "Ahmed", text: "Yes. He said we had to finish it by Thursday, and he promised he would give us an extra day off in April." },
      { speaker: "Laila", text: "Great. I'll start it today. Thanks for telling me everything!" },
    ],
    grammar: {
      title: "Reported statements: say and tell",
      explanation:
        "We use reported speech to tell someone what another person said. The usual patterns are say (that) + clause and tell + person + (that) + clause. When the reporting verb is in the past, we usually move the tense one step back: present simple becomes past simple, present continuous becomes past continuous, present perfect and past simple become past perfect, will becomes would and can becomes could. Pronouns and time words also change: today becomes that day, tomorrow becomes the next day, and here becomes there. If the information is still true now, the tense change is optional. Common mistake: tell always needs a person after it. Say 'She told me that…', not 'She said me that…' or 'She told that…'.",
      examples: [
        { sentence: "'I'm tired.' → She said (that) she was tired.", note: "present simple → past simple; 'that' is optional" },
        { sentence: "'We're watching the match.' → They told me they were watching the match.", note: "present continuous → past continuous" },
        { sentence: "'I've lost my keys.' → Omar said he had lost his keys.", note: "present perfect → past perfect" },
        { sentence: "'I'll call you tomorrow.' → Nour said she would call me the next day.", note: "will → would; tomorrow → the next day" },
        { sentence: "'I can't come.' → Hassan told us he couldn't come.", note: "can → could; tell + person" },
        { sentence: "'Alexandria is on the Mediterranean.' → The teacher said Alexandria is on the Mediterranean.", note: "still true, so the tense does not need to change" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What did Mr Karim announce?", options: ["a new salary system", "a holiday in March", "a new branch in Cairo", "a new manager"], correct: 2 },
      { question: "When will the new branch open?", options: ["in March", "in April", "next week", "on Thursday"], correct: 0 },
      { question: "What was Omar's real reason for volunteering?", options: ["He loves Cairo's traffic.", "His family lives in Cairo.", "He wants a bigger office.", "The salary"], correct: 3 },
      { question: "What did Mr Karim promise?", options: ["a bonus", "an extra day off in April", "a new laptop", "a trip to Cairo"], correct: 1 },
    ],
    grammarExercises: [
      { question: "'I am busy.' → He said that he ___ busy.", options: ["is", "was", "has been", "will be"], correct: 1 },
      { question: "'We will help you.' → They said they ___ help me.", options: ["will", "can", "are", "would"], correct: 3 },
      { question: "Which sentence is correct?", options: ["She told me that she was hungry.", "She said me that she was hungry.", "She told that she was hungry.", "She said to that she was hungry."], correct: 0 },
      { question: "'I have finished my homework.' → Mariam said she ___ her homework.", options: ["has finished", "finishes", "had finished", "was finish"], correct: 2 },
      { question: "'I'll see you tomorrow.' → He said he would see me ___.", options: ["yesterday", "the next day", "the day before", "today"], correct: 1 },
      { question: "'I can swim.' → Youssef told me he ___ swim.", options: ["can't", "would", "is", "could"], correct: 3 },
    ],
    examQuestions: [
      { question: "To tell a group of people something officially is to ___ it.", options: ["announce", "admit", "complain", "gossip"], correct: 0 },
      { question: "'I'm working late tonight.' → Ahmed said he ___ late that night.", options: ["is working", "works", "was working", "has worked"], correct: 2 },
      { question: "The last day you can finish something is the ___.", options: ["rumour", "message", "manager", "deadline"], correct: 3 },
      { question: "She ___ me that the bus was late.", options: ["said", "told", "spoke", "talked"], correct: 1 },
      { question: "He ___ that he had broken the window and said sorry.", options: ["announced", "promised", "admitted", "confirmed"], correct: 2 },
      { question: "Don't believe it. It's just a ___, and nobody knows if it's true.", options: ["rumour", "deadline", "manager", "promise"], correct: 0 },
      { question: "'I don't like fish.' → Salma said she ___ fish.", options: ["doesn't like", "didn't like", "not liked", "don't like"], correct: 1 },
      { question: "'I bought a new phone.' → Hassan told me he ___ a new phone.", options: ["buys", "has bought", "is buying", "had bought"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "'I'm leaving now.' → Farida said she ___ then.", options: ["is leaving", "leaves", "has left", "was leaving"], correct: 3 },
      { question: "In reported speech, 'here' usually becomes ___.", options: ["now", "there", "that day", "then"], correct: 1 },
      { question: "He was angry and ___ about the cold food.", options: ["complained", "confirmed", "promised", "announced"], correct: 0 },
      { question: "'We can't come to the party.' → They told us they ___ come.", options: ["can't", "won't", "couldn't", "didn't"], correct: 2 },
    ],
    reading: {
      title: "A Day of Messages",
      text:
        "Salma works at the reception desk of a small hotel near the Corniche in Alexandria. Her job is not only to check guests in and out. She also passes on messages, and last Saturday was the busiest day she had ever had.\n\n" +
        "At nine o'clock, a man phoned from Cairo. He said that he was the manager of a tour company and that a group of twenty tourists would arrive that afternoon. He told Salma that the group needed rooms with a sea view. Salma checked the computer and explained that there were only twelve sea-view rooms free. The man said that was fine and promised he would call back.\n\n" +
        "An hour later, Mr Ahmed, the hotel owner, came to the desk. Salma told him that a big group was coming. He looked worried and said he hadn't heard anything about it. Then he admitted that he had forgotten to check his emails for two days. He said that he would ask the cleaners to prepare the rooms immediately.\n\n" +
        "At lunchtime, a guest called Mrs Laila came down to complain. She said her air conditioner wasn't working and that she couldn't sleep. Salma apologised and told her that a technician would come within an hour. The technician arrived, fixed the air conditioner and said that it had only needed a new filter.\n\n" +
        "At four o'clock the tour group arrived, but there were only ten people, not twenty. The tour guide explained that half the group had decided to stay in Cairo. Salma laughed and said that she was glad, because now everyone could have a sea view.\n\n" +
        "That evening, Salma's mother asked her about her day. Salma said that she was exhausted, but she was proud. She told her mother that she had learnt one important lesson: always write every message down.",
      questions: [
        { question: "Where does Salma work?", options: ["at a tour company in Cairo", "at a restaurant on the Corniche", "at a hotel reception desk", "at a travel agency"], correct: 2 },
        { question: "What did the man from Cairo say?", options: ["He wanted to cancel a booking.", "A group of twenty tourists would arrive that afternoon.", "He was the hotel owner.", "He needed a taxi."], correct: 1 },
        { question: "How many sea-view rooms were free?", options: ["twelve", "ten", "twenty", "eight"], correct: 0 },
        { question: "Why hadn't Mr Ahmed heard about the group?", options: ["The phone was broken.", "Salma forgot to tell him.", "The tour company didn't call.", "He hadn't checked his emails for two days."], correct: 3 },
        { question: "What was Mrs Laila's problem?", options: ["Her room was dirty.", "Her air conditioner wasn't working.", "She had lost her key.", "She wanted a sea view."], correct: 1 },
        { question: "In paragraph 4, 'apologised' means ___.", options: ["got angry", "asked a question", "said sorry", "called someone"], correct: 2 },
        { question: "What did the technician say?", options: ["It had only needed a new filter.", "It needed a new air conditioner.", "He would come back the next day.", "The room was too hot."], correct: 0 },
        { question: "Why did only ten tourists arrive?", options: ["The bus broke down.", "The hotel was full.", "They missed the train.", "Half the group had decided to stay in Cairo."], correct: 3 },
        { question: "How did Salma feel at the end of the day?", options: ["bored and angry", "ill and sad", "tired but proud", "worried and confused"], correct: 2 },
        { question: "What lesson did Salma learn?", options: ["Never answer the phone.", "Always write every message down.", "Always give guests sea-view rooms.", "Check emails once a week."], correct: 1 },
      ],
    },
    listening: {
      transcript:
        "Hi Mariam, it's Omar. You weren't in class today, so I'm calling to tell you what Miss Nour said. She said that the exam was moving from Sunday to Tuesday. She told us we had to read chapters five and six, and she said she would send the practice questions by email tonight. Oh, and she mentioned that the library was closing early on Monday, so if you need books, go tomorrow. Call me back if you have any questions. Bye!",
      questions: [
        { question: "Why is Omar calling Mariam?", options: ["to invite her to the library", "to ask for her notes", "to cancel a meeting", "to tell her what the teacher said"], correct: 3 },
        { question: "When is the exam now?", options: ["on Tuesday", "on Sunday", "on Monday", "tomorrow"], correct: 0 },
        { question: "Which chapters must they read?", options: ["three and four", "one and two", "five and six", "six and seven"], correct: 2 },
        { question: "How will Miss Nour send the practice questions?", options: ["by post", "by email", "in class", "by text message"], correct: 1 },
        { question: "What did Miss Nour say about the library?", options: ["It was closing early on Monday.", "It was closed on Tuesday.", "It had new books.", "It was opening late tomorrow."], correct: 0 },
      ],
    },
    discussionQuestions: [
      { question: "Do people change stories when they report what others said? Why?", modelAnswer: "Yes, I think people often change stories without meaning to. They forget small details or add their own opinion, so the message becomes different.", emoji: "🗣️" },
      { question: "What is the best news someone has ever told you?", modelAnswer: "My father once told me that I had passed my exams with a very high grade. He said that he was proud of me, and I'll never forget that moment.", emoji: "🎉" },
      { question: "Is gossip at work or school harmful? Why or why not?", modelAnswer: "I think gossip is usually harmful because it can hurt people's feelings. Rumours spread quickly, and often they aren't true at all.", emoji: "🤫" },
    ],
    writingPrompt:
      "Write a short email to a classmate who missed a lesson. Report at least five things the teacher said, using said and told correctly.",
    speakingPrompt:
      "Ask a partner three questions about their weekend, then report their answers to the class using 'He said that…' or 'She told me that…'.",
  },

  "b1-13": {
    levelId: "b1",
    levelLabel: "B1 Intermediate",
    lessonNumber: 13,
    title: "He asked me…",
    description:
      "Report questions and requests correctly, using if/whether, statement word order and ask/tell + object + to-infinitive.",
    vocabulary: [
      { word: "interview", meaning: "a formal meeting where someone asks you questions, for example for a job", example: "I have a job interview at a bank on Sunday.", emoji: "🎙️", arabic: "مقابلة (عمل)" },
      { word: "interviewer", meaning: "the person who asks the questions in an interview", example: "The interviewer asked me why I wanted the job.", emoji: "🧑‍💼", arabic: "الشخص الذي يُجري المقابلة" },
      { word: "candidate", meaning: "a person who is trying to get a job or a place", example: "There were twenty candidates for only two jobs.", emoji: "🙋", arabic: "مرشّح" },
      { word: "apply", meaning: "to ask officially for a job, a place at university or a visa", example: "She applied for a scholarship to study in Germany.", emoji: "📝", arabic: "يتقدّم بطلب" },
      { word: "application form", meaning: "a paper or online document you fill in to ask for something", example: "Please complete the application form in black ink.", emoji: "📄", arabic: "استمارة الطلب" },
      { word: "experience", meaning: "knowledge and skill that you get from doing a job or activity", example: "Do you have any experience of working with children?", emoji: "🧰", arabic: "خبرة" },
      { word: "qualification", meaning: "a degree or certificate that shows you have studied or trained", example: "You need a teaching qualification to work at this school.", emoji: "🎓", arabic: "مؤهّل" },
      { word: "request", meaning: "the act of politely asking for something", example: "The hotel accepted our request for a quiet room.", emoji: "📨", arabic: "طلب" },
      { word: "remind", meaning: "to help someone remember something", example: "Can you remind me to call the dentist tomorrow?", emoji: "⏰", arabic: "يُذكّر" },
      { word: "wonder", meaning: "to ask yourself something because you want to know", example: "I wonder whether the shop is still open.", emoji: "🤔", arabic: "يتساءل" },
      { word: "permission", meaning: "when someone says you are allowed to do something", example: "You need your parents' permission to go on the trip.", emoji: "🟢", arabic: "إذن" },
      { word: "appointment", meaning: "an arranged time to meet someone, such as a doctor", example: "I've got an appointment at the visa office at nine.", emoji: "🗓️", arabic: "موعد" },
    ],
    dialogue: [
      { speaker: "Farida", text: "So, how was the interview? What did they ask you?" },
      { speaker: "Youssef", text: "Well, first the interviewer asked me why I wanted to work at the bank." },
      { speaker: "Farida", text: "That's a normal question. What did you say?" },
      { speaker: "Youssef", text: "I said I liked working with numbers and people. Then she asked if I had any experience." },
      { speaker: "Farida", text: "And you told her about your summer job at the hotel?" },
      { speaker: "Youssef", text: "Yes. She also asked me where I saw myself in five years." },
      { speaker: "Farida", text: "Ooh, that's a difficult one! Did they ask about the salary?" },
      { speaker: "Youssef", text: "No, but another man asked whether I could start next month." },
      { speaker: "Farida", text: "And can you?" },
      { speaker: "Youssef", text: "Of course! At the end, they asked me to send copies of my qualifications by Thursday." },
      { speaker: "Farida", text: "Did they tell you when they would decide?" },
      { speaker: "Youssef", text: "They told me not to worry and said they would call me next week." },
    ],
    grammar: {
      title: "Reported questions and requests",
      explanation:
        "Reported questions use statement word order, not question order, and they have no question mark. For wh- questions, keep the question word: 'Where do you live?' becomes 'She asked me where I lived.' For yes/no questions, use if or whether: 'Are you ready?' becomes 'He asked if I was ready.' Do not use do, does or did in a reported question. Tenses move back as in reported statements. For requests and orders, use ask or tell + object + to-infinitive, and not to for negatives: 'Please wait' becomes 'She asked me to wait', and 'Don't be late' becomes 'He told us not to be late.' Common mistake: 'He asked me where did I live' is wrong; say 'He asked me where I lived.'",
      examples: [
        { sentence: "'Where do you work?' → She asked me where I worked.", note: "wh- question: statement word order and no 'do'" },
        { sentence: "'Have you finished?' → The teacher asked if we had finished.", note: "yes/no question: use if" },
        { sentence: "'Can you speak French?' → They asked whether I could speak French.", note: "whether means the same as if here" },
        { sentence: "'Please close the door.' → My mother asked me to close the door.", note: "request: ask + object + to-infinitive" },
        { sentence: "'Don't touch the cake!' → Nour told the children not to touch the cake.", note: "negative order: tell + object + not to" },
        { sentence: "'What time does the train leave?' → I asked what time the train left.", note: "no 'does'; the tense moves back" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What was the first question the interviewer asked?", options: ["why Youssef wanted to work at the bank", "how old Youssef was", "where Youssef lived", "when Youssef could start"], correct: 0 },
      { question: "What experience does Youssef have?", options: ["working at a bank", "teaching maths", "working in a shop", "a summer job at a hotel"], correct: 3 },
      { question: "What did the other man ask?", options: ["if Youssef wanted a high salary", "whether Youssef could start next month", "where Youssef had studied", "if Youssef had a car"], correct: 1 },
      { question: "What did they ask Youssef to do?", options: ["come back on Thursday", "call them next week", "send copies of his qualifications by Thursday", "fill in a form online"], correct: 2 },
    ],
    grammarExercises: [
      { question: "'Where do you live?' → She asked me where ___.", options: ["do I live", "did I live", "I lived", "I do live"], correct: 2 },
      { question: "'Are you hungry?' → My mum asked ___ I was hungry.", options: ["if", "that", "what", "do"], correct: 0 },
      { question: "'Please help me.' → Mariam asked me ___ her.", options: ["help", "to help", "helping", "that I help"], correct: 1 },
      { question: "'Don't open the window.' → He told me ___ the window.", options: ["don't open", "not open", "to not opening", "not to open"], correct: 3 },
      { question: "Which sentence is correct?", options: ["She asked me what time it was.", "She asked me what time was it.", "She asked me what time is it?", "She asked me what time did it be."], correct: 0 },
      { question: "'Have you seen my keys?' → Karim asked ___ his keys.", options: ["have I seen", "if had I seen", "if I had seen", "that I had seen"], correct: 2 },
    ],
    examQuestions: [
      { question: "A person who is trying to get a job is a ___.", options: ["manager", "candidate", "colleague", "neighbour"], correct: 1 },
      { question: "'What is your name?' → The officer asked me what ___.", options: ["is my name", "was my name", "my name is", "my name was"], correct: 3 },
      { question: "To ask officially for a job is to ___ for it.", options: ["apply", "remind", "wonder", "permit"], correct: 0 },
      { question: "'Can you lend me 100 pounds?' → Hassan asked ___ lend him 100 pounds.", options: ["if I can", "me if could I", "if I could", "that I could"], correct: 2 },
      { question: "Please ___ me to call the dentist tomorrow. I always forget.", options: ["wonder", "apply", "request", "remind"], correct: 3 },
      { question: "You need your parents' ___ to go on the school trip.", options: ["interview", "permission", "experience", "candidate"], correct: 1 },
      { question: "The teacher told us ___ during the exam.", options: ["don't talk", "not talking", "not to talk", "to not talked"], correct: 2 },
      { question: "I have an ___ with the doctor at 4 p.m.", options: ["appointment", "application", "experience", "interviewer"], correct: 0 },
    ],
    homeworkQuestions: [
      { question: "'Why are you late?' → My boss asked me why ___ late.", options: ["was I", "I was", "am I", "did I be"], correct: 1 },
      { question: "'Is the museum open?' → The tourist asked ___ the museum was open.", options: ["what", "that", "whether", "does"], correct: 2 },
      { question: "'Please sit down.' → The doctor asked me ___.", options: ["sit down", "sitting down", "that I sit down", "to sit down"], correct: 3 },
      { question: "A degree or certificate that shows you have studied or trained is a ___.", options: ["qualification", "permission", "request", "reminder"], correct: 0 },
    ],
    reading: {
      title: "Questions at the Visa Office",
      text:
        "When Mariam won a scholarship to study engineering in Germany, she was delighted. But before she could travel, she had to get a student visa, and that meant an interview at the visa office in Cairo. She had heard many stories about difficult interviews, so she was very nervous.\n\n" +
        "She arrived at eight in the morning with all her documents. A security guard asked her if she had an appointment. When she showed him the letter, he told her to wait in the hall and not to use her phone. After an hour, a woman called her name and asked her to come to window number four.\n\n" +
        "The officer behind the window was a serious man with glasses. First, he asked Mariam why she had chosen Germany. She explained that the university had an excellent engineering programme and that she had received a scholarship. Then he asked her where she would live and how she would pay for her food and books. Mariam showed him a letter from the university and her bank statement.\n\n" +
        "Next, the officer asked whether she spoke any German. Mariam smiled and answered in German that she had studied it for a year at a language centre in Alexandria. The officer looked surprised and, for the first time, he smiled too. He wanted to know if she planned to come back to Egypt after her studies. She told him that she hoped to work for an engineering company in Egypt one day.\n\n" +
        "Finally, he asked her to give her fingerprints and told her to come back in two weeks to collect her passport. As she left, Mariam wondered if she had answered everything correctly.\n\n" +
        "Two weeks later, she opened her passport and saw the visa inside. She called her mother immediately. Her mother asked her if she was crying. 'Yes,' Mariam laughed, 'but they're happy tears!'",
      questions: [
        { question: "Why did Mariam need a visa?", options: ["to visit her family", "to work in Germany", "to go on holiday", "to study in Germany"], correct: 3 },
        { question: "How did Mariam feel before the interview?", options: ["bored", "nervous", "angry", "confident"], correct: 1 },
        { question: "What did the security guard tell her?", options: ["to come back the next day", "to go to window four", "to wait in the hall and not to use her phone", "to show her passport"], correct: 2 },
        { question: "What did the officer ask first?", options: ["why she had chosen Germany", "how old she was", "where she would live", "if she spoke German"], correct: 0 },
        { question: "How did Mariam show she could pay for food and books?", options: ["She showed a job contract.", "She called her father.", "She showed a letter from the university and her bank statement.", "She paid in cash."], correct: 2 },
        { question: "Where did Mariam study German?", options: ["at a university in Germany", "at a school in Cairo", "online", "at a language centre in Alexandria"], correct: 3 },
        { question: "Why did the officer smile?", options: ["Mariam told a joke.", "He was surprised that she answered in German.", "The interview was over.", "He knew her family."], correct: 1 },
        { question: "What are Mariam's plans after her studies?", options: ["to work for an engineering company in Egypt", "to stay in Germany forever", "to become a German teacher", "to travel around Europe"], correct: 0 },
        { question: "In paragraph 5, 'wondered' means ___.", options: ["was sure", "forgot", "remembered", "asked herself"], correct: 3 },
        { question: "Why was Mariam crying at the end?", options: ["She was sad to leave her family.", "She was happy because she had got the visa.", "She had lost her passport.", "The officer had been rude."], correct: 1 },
      ],
    },
    listening: {
      transcript:
        "Yesterday I called the internet company because my connection kept stopping. The woman on the phone asked me what my account number was. Then she asked if I had restarted the router. I said I had done it three times. She asked me to unplug it for one minute and told me not to switch it on again until she said so. Finally, she asked whether the light was green. It was! Before she said goodbye, she told me to call again if the problem came back.",
      questions: [
        { question: "Why did the speaker call the company?", options: ["to pay a bill", "to buy a new router", "because his internet connection kept stopping", "to change his account number"], correct: 2 },
        { question: "What was the first thing the woman asked?", options: ["if he had restarted the router", "what his account number was", "where he lived", "whether the light was green"], correct: 1 },
        { question: "How many times had he restarted the router?", options: ["once", "twice", "four times", "three times"], correct: 3 },
        { question: "What did she ask him to do?", options: ["unplug the router for one minute", "buy a new cable", "call back later", "switch off his computer"], correct: 0 },
        { question: "What did she tell him at the end?", options: ["to buy a new router", "to send an email", "to call again if the problem came back", "never to call again"], correct: 2 },
      ],
    },
    discussionQuestions: [
      { question: "What questions do job interviewers usually ask, and how should you answer them?", modelAnswer: "Interviewers often ask why you want the job and what experience you have. You should answer honestly and give a clear example from your studies or past work.", emoji: "💼" },
      { question: "Have you ever had to answer questions at an official office? What did they ask you?", modelAnswer: "Yes, when I renewed my passport, the officer asked me where I lived and whether my job had changed. It was quick, but it was a little stressful.", emoji: "🛂" },
      { question: "Is it polite to ask people how much they earn? Why or why not?", modelAnswer: "In my opinion, it isn't polite to ask about salary unless you know the person very well. Many people in Egypt think money is a private topic.", emoji: "💰" },
    ],
    writingPrompt:
      "Write about a real or imaginary interview. Report at least six questions the interviewer asked you and two requests the interviewer made.",
    speakingPrompt:
      "Role-play a job interview with a partner, then tell another student what you were asked, using 'They asked me if…' and 'They wanted to know…'.",
  },

  "b1-14": {
    levelId: "b1",
    levelLabel: "B1 Intermediate",
    lessonNumber: 14,
    title: "Choosing a career",
    description:
      "Talk about jobs, ambitions and career choices using gerunds and infinitives correctly, including verbs like remember and stop that change meaning.",
    vocabulary: [
      { word: "career", meaning: "the job or series of jobs you do during your working life", example: "She wants a career in medicine like her mother.", emoji: "🧭", arabic: "مسيرة مهنية" },
      { word: "profession", meaning: "a job that needs special training and education", example: "Teaching is a profession that many people respect.", emoji: "👩‍⚕️", arabic: "مهنة" },
      { word: "salary", meaning: "the money you receive every month for your job", example: "His salary is higher now that he works for an international company.", emoji: "💵", arabic: "راتب" },
      { word: "ambition", meaning: "a strong wish to achieve something", example: "My ambition is to open my own clinic one day.", emoji: "🎯", arabic: "طموح" },
      { word: "skill", meaning: "an ability to do something well, usually after practice", example: "Good communication is an important skill for any job.", emoji: "🛠️", arabic: "مهارة" },
      { word: "degree", meaning: "the qualification you get after finishing a university course", example: "Nour has a degree in computer science from Alexandria University.", emoji: "🎓", arabic: "شهادة جامعية" },
      { word: "training", meaning: "the process of learning the skills you need for a job", example: "New employees get two weeks of training before they start.", emoji: "📚", arabic: "تدريب" },
      { word: "promotion", meaning: "a move to a more important job in the same company", example: "She got a promotion and is now head of her department.", emoji: "📈", arabic: "ترقية" },
      { word: "volunteer", meaning: "to offer to do work without being paid", example: "Every summer I volunteer at a children's hospital.", emoji: "🙌", arabic: "يتطوّع" },
      { word: "flexible hours", meaning: "working times that you can change to suit you", example: "I'd like a job with flexible hours so I can continue studying.", emoji: "🕘", arabic: "ساعات عمل مرنة" },
      { word: "consider", meaning: "to think carefully about something before deciding", example: "I'm considering studying abroad next year.", emoji: "🤔", arabic: "يفكّر جدّيًا في" },
      { word: "afford", meaning: "to have enough money to pay for something", example: "We can't afford to buy a new car this year.", emoji: "💳", arabic: "يقدر على تحمّل التكلفة" },
    ],
    dialogue: [
      { speaker: "Salma", text: "Have you decided what to study at university yet?" },
      { speaker: "Omar", text: "Not yet. My father wants me to become an engineer, but I'm considering studying graphic design." },
      { speaker: "Salma", text: "Why design? You're great at maths." },
      { speaker: "Omar", text: "I know, but I enjoy drawing much more. Spending all day on calculations sounds boring to me." },
      { speaker: "Salma", text: "Have you tried talking to your father about it?" },
      { speaker: "Omar", text: "Yes, I tried, but he stopped listening after two minutes!" },
      { speaker: "Salma", text: "Maybe you need to show him your work. Remember to take your best drawings when you talk to him." },
      { speaker: "Omar", text: "Good idea. I'm also thinking of doing a design course this summer to improve my skills." },
      { speaker: "Salma", text: "That's smart. And designers can earn a good salary now, especially working online." },
      { speaker: "Omar", text: "Exactly. I'd like to work for international companies without leaving Alexandria." },
      { speaker: "Salma", text: "Well, I'm happy to help. My friend Nour is a designer. I'll ask her to meet you." },
      { speaker: "Omar", text: "Thanks, Salma! I'm looking forward to meeting her." },
    ],
    grammar: {
      title: "Gerunds and infinitives",
      explanation:
        "Use the -ing form (gerund) as the subject of a sentence ('Swimming is good exercise'), after prepositions ('interested in teaching', 'before leaving') and after verbs such as enjoy, avoid, consider, finish, mind, suggest and keep. Use to + infinitive after verbs such as decide, hope, plan, want, afford, refuse and agree, after many adjectives ('happy to help', 'easy to learn') and to explain purpose ('I went to Cairo to apply for a job'). Some verbs change meaning: 'I stopped eating sweets' (I don't eat them now) but 'I stopped to buy water' (I stopped in order to buy water); 'Remember to lock the door' (a future duty) but 'I remember meeting him' (a past memory). Common mistake: after a preposition, never use to + infinitive. Say 'I'm good at drawing', not 'I'm good at to draw'.",
      examples: [
        { sentence: "Working with children needs a lot of patience.", note: "gerund as the subject of the sentence" },
        { sentence: "She's interested in becoming a pilot.", note: "preposition + -ing" },
        { sentence: "I can't afford to buy a new laptop this year.", note: "afford + to-infinitive" },
        { sentence: "It's difficult to find a job without experience.", note: "adjective + to-infinitive" },
        { sentence: "He went to the careers office to ask for advice.", note: "to-infinitive of purpose (why he went)" },
        { sentence: "I remember visiting the factory as a child, so please remember to bring the photos.", note: "remember + -ing = past memory; remember + to = future duty" },
        { sentence: "We stopped to have lunch, and then we stopped talking about work.", note: "stop + to = in order to; stop + -ing = end an activity" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What is Omar considering studying?", options: ["engineering", "medicine", "maths", "graphic design"], correct: 3 },
      { question: "Why doesn't Omar want to be an engineer?", options: ["Spending all day on calculations sounds boring to him.", "He is bad at maths.", "Engineers don't earn much.", "His father doesn't want him to."], correct: 0 },
      { question: "What happened when Omar talked to his father?", options: ["His father agreed immediately.", "His father got angry and shouted.", "His father stopped listening after two minutes.", "His father asked to see his drawings."], correct: 2 },
      { question: "Who is Nour?", options: ["Omar's sister", "a designer and Salma's friend", "Omar's teacher", "an engineer"], correct: 1 },
    ],
    grammarExercises: [
      { question: "I'm thinking of ___ a course in web design.", options: ["doing", "to do", "do", "done"], correct: 0 },
      { question: "We can't afford ___ a car this year.", options: ["buying", "buy", "to buy", "bought"], correct: 2 },
      { question: "___ in a hospital is tiring but rewarding.", options: ["Work", "To working", "Worked", "Working"], correct: 3 },
      { question: "Karim went to the careers centre ___ advice.", options: ["for getting", "to get", "getting", "get"], correct: 1 },
      { question: "I remember ___ my first job interview. I was so nervous!", options: ["to have", "having", "have", "to having"], correct: 1 },
      { question: "He felt sleepy while driving, so he stopped at a café ___ a coffee.", options: ["having", "to having", "to have", "have"], correct: 2 },
    ],
    examQuestions: [
      { question: "The money you receive every month for your job is your ___.", options: ["promotion", "degree", "salary", "skill"], correct: 2 },
      { question: "She got a ___ and is now the head of her department.", options: ["promotion", "training", "volunteer", "career"], correct: 0 },
      { question: "I don't mind ___ at weekends if the pay is good.", options: ["to work", "work", "worked", "working"], correct: 3 },
      { question: "It's important ___ a CV that is clear and short.", options: ["writing", "to write", "write", "wrote"], correct: 1 },
      { question: "He wants to ___ at the children's hospital this summer, without pay.", options: ["volunteer", "afford", "consider", "promote"], correct: 0 },
      { question: "Laila is very good at ___ problems.", options: ["solve", "to solve", "solved", "solving"], correct: 3 },
      { question: "My biggest ___ is to open my own clinic one day.", options: ["salary", "training", "ambition", "flexible hours"], correct: 2 },
      { question: "Don't forget ___ your certificates to the interview.", options: ["bringing", "to bring", "bring", "brought"], correct: 1 },
    ],
    homeworkQuestions: [
      { question: "Have you finished ___ your application form?", options: ["filling in", "to fill in", "fill in", "filled in"], correct: 0 },
      { question: "Communication is an important ___ for teachers.", options: ["salary", "promotion", "degree", "skill"], correct: 3 },
      { question: "My parents agreed ___ for my course.", options: ["paying", "pay", "to pay", "paid"], correct: 2 },
      { question: "Before ___ a career, talk to people who do that job.", options: ["choose", "choosing", "to choose", "chose"], correct: 1 },
    ],
    reading: {
      title: "From Accountant to Baker",
      text:
        "Farida always seemed to have a perfect plan. She studied commerce at Alexandria University because her parents believed that working in a bank was the safest career. After graduating, she found a job in an accounting office in Smouha. The salary was good and the hours were regular, but after two years she realised she wasn't happy.\n\n" +
        "'I enjoyed meeting my colleagues, but I hated sitting in front of numbers all day,' she says. 'The only time I felt really happy was at the weekend, when I baked cakes for my family.' Her friends loved her desserts and kept asking her to make them for birthdays and engagement parties. Slowly, Farida began considering a different future.\n\n" +
        "Changing careers was not easy. Farida knew she couldn't afford to stop working immediately, so she decided to take an evening baking course in Cairo once a week. For six months she travelled by train every Thursday after work. 'I remember feeling exhausted, but I never thought about giving up,' she explains. She also started posting photos of her cakes online to find customers.\n\n" +
        "When she finally had enough orders, Farida stopped working at the office and opened a small kitchen at home. Her father was worried at first. He asked her if she was sure about leaving a stable job. 'I promised to work hard and to save money for six months before taking any big risks,' she says.\n\n" +
        "Today, three years later, Farida runs a small bakery near the Corniche with two employees. She works longer hours than before, but she is proud of what she has built. Her advice for young people is simple: 'Don't be afraid of trying something new. Choosing a career is not about what other people expect. It's about finding work you are happy to do every day.'",
      questions: [
        { question: "Why did Farida study commerce?", options: ["She loved numbers.", "Her parents thought banking was a safe career.", "Her friends studied it.", "It was the only course available."], correct: 1 },
        { question: "Where did Farida work after graduating?", options: ["in a bank in Cairo", "in a bakery", "at a university", "in an accounting office in Smouha"], correct: 3 },
        { question: "When did Farida feel really happy?", options: ["when she baked cakes at the weekend", "when she got her salary", "when she travelled to Cairo", "when she met her manager"], correct: 0 },
        { question: "Why didn't Farida leave her job immediately?", options: ["She liked her manager.", "Her father refused.", "She couldn't afford to stop working.", "The course was online."], correct: 2 },
        { question: "How often did she go to the baking course?", options: ["every day", "twice a week", "once a month", "once a week, on Thursdays"], correct: 3 },
        { question: "In paragraph 3, 'giving up' means ___.", options: ["stopping trying", "giving presents", "getting tired", "going home"], correct: 0 },
        { question: "How did she find her first customers?", options: ["through her father's friends", "by working at a hotel", "by posting photos of her cakes online", "by selling cakes at the office"], correct: 2 },
        { question: "How did her father feel at first?", options: ["excited", "worried", "angry", "proud"], correct: 1 },
        { question: "What is true about Farida's life now?", options: ["She works longer hours but feels proud.", "She has gone back to accounting.", "She works alone at home.", "She has more free time than before."], correct: 0 },
        { question: "What is Farida's main advice?", options: ["Always choose the safest job.", "Study commerce first.", "Work in a bank before opening a business.", "Choose work you are happy to do, not what others expect."], correct: 3 },
      ],
    },
    listening: {
      transcript:
        "Good morning, everyone. My name is Mr Hassan, and I'm the careers adviser here. Today I want to give you three tips. First, think about what you enjoy doing, not only about the salary. Second, try volunteering in the summer. It's a great way to gain experience and learn new skills. Third, don't be afraid to ask questions. Talking to people who already do a job is the best way to understand it. My office is open every Tuesday after lunch, so feel free to come and see me.",
      questions: [
        { question: "Who is Mr Hassan?", options: ["a maths teacher", "the careers adviser", "the head teacher", "a doctor"], correct: 1 },
        { question: "What is his first tip?", options: ["Think about what you enjoy doing.", "Think only about the salary.", "Study abroad.", "Get a part-time job."], correct: 0 },
        { question: "Why does he recommend volunteering?", options: ["It pays well.", "It is fun with friends.", "The school requires it.", "It helps you gain experience and skills."], correct: 3 },
        { question: "According to him, what is the best way to understand a job?", options: ["reading books about it", "watching videos online", "talking to people who already do it", "asking your parents"], correct: 2 },
        { question: "When is his office open?", options: ["every Tuesday after lunch", "every morning", "on Thursdays", "at weekends"], correct: 0 },
      ],
    },
    discussionQuestions: [
      { question: "Is it more important to enjoy your job or to earn a high salary?", modelAnswer: "I think enjoying your job is more important, because you spend most of your day at work. However, earning enough to support your family is also necessary.", emoji: "💼" },
      { question: "Should parents choose their children's careers? Why or why not?", modelAnswer: "Parents can give useful advice, but I believe young people should make the final decision. Studying something you hate can make you unhappy for many years.", emoji: "👨‍👩‍👧" },
      { question: "What job would you like to be doing in ten years?", modelAnswer: "I'd love to be working as a software developer for an international company. I'm interested in building apps that help students learn.", emoji: "🎯" },
    ],
    writingPrompt:
      "Write a paragraph of about 120 words about your dream career. Explain why you want to do it and what you plan to do to achieve it, using at least five gerunds and five infinitives.",
    speakingPrompt:
      "Talk for two minutes about a job you would hate doing and a job you would enjoy doing, giving reasons with verbs like enjoy, avoid, hope and decide.",
  },

  "b1-15": {
    levelId: "b1",
    levelLabel: "B1 Intermediate",
    lessonNumber: 15,
    title: "Getting on and giving up",
    description:
      "Use common phrasal verbs to talk about relationships, habits and hobbies, and put objects and pronouns in the right place.",
    vocabulary: [
      { word: "get on with", meaning: "to have a friendly relationship with someone", example: "I get on with my new colleagues very well.", emoji: "😊", arabic: "يتوافق مع / علاقته طيبة بـ" },
      { word: "give up", meaning: "to stop doing something, or to stop trying", example: "My father gave up smoking ten years ago.", emoji: "🏳️", arabic: "يُقلع عن / يستسلم" },
      { word: "take up", meaning: "to start a new hobby or activity", example: "Nour took up swimming last summer.", emoji: "🏊", arabic: "يبدأ (هواية جديدة)" },
      { word: "look after", meaning: "to take care of someone or something", example: "My grandmother looks after my little brother after school.", emoji: "🤱", arabic: "يعتني بـ" },
      { word: "find out", meaning: "to discover information", example: "I need to find out what time the train leaves.", emoji: "🔍", arabic: "يكتشف / يعرف" },
      { word: "put off", meaning: "to move something to a later time", example: "We put off the meeting until next week.", emoji: "⏳", arabic: "يؤجّل" },
      { word: "turn down", meaning: "to say no to an offer or invitation", example: "She turned down the job because it was too far away.", emoji: "🙅", arabic: "يرفض (عرضًا)" },
      { word: "carry on", meaning: "to continue doing something", example: "Carry on reading while I make some tea.", emoji: "➡️", arabic: "يستمر" },
      { word: "run out of", meaning: "to have none of something left", example: "We've run out of bread, so I'll go to the bakery.", emoji: "🫙", arabic: "ينفد منه" },
      { word: "set up", meaning: "to start a business or organisation", example: "My uncle set up his own company in 2015.", emoji: "🏗️", arabic: "يؤسّس" },
      { word: "come across", meaning: "to find or meet something by chance", example: "I came across an old photo of my parents in a drawer.", emoji: "🗂️", arabic: "يعثر على بالصدفة" },
      { word: "bring up", meaning: "to care for a child until he or she is an adult", example: "My grandparents brought me up in Mansoura.", emoji: "👨‍👩‍👦", arabic: "يُربّي" },
    ],
    dialogue: [
      { speaker: "Laila", text: "You look great, Hassan! Have you taken up a sport?" },
      { speaker: "Hassan", text: "Yes, I took up running three months ago. I run along the Corniche every morning." },
      { speaker: "Laila", text: "Wow. I tried running last year, but I gave up after a week." },
      { speaker: "Hassan", text: "I nearly gave it up too, but my friend Ahmed told me to carry on." },
      { speaker: "Laila", text: "Do you get on with the people in your running group?" },
      { speaker: "Hassan", text: "Very well. We meet at six, so I can't put it off. They'd laugh at me!" },
      { speaker: "Laila", text: "And what about sugar? You used to eat basbousa every day." },
      { speaker: "Hassan", text: "I've cut down a lot. My doctor found out that my sugar level was high." },
      { speaker: "Laila", text: "Oh no. Are you OK now?" },
      { speaker: "Hassan", text: "Yes, much better. Last week someone offered me a piece of cake and I turned it down!" },
      { speaker: "Laila", text: "I'm impressed. Maybe I'll join your group. Do I need special shoes?" },
      { speaker: "Hassan", text: "Just comfortable ones. Come on Saturday and I'll look after you on your first run." },
    ],
    grammar: {
      title: "Phrasal verbs: meaning and word order",
      explanation:
        "A phrasal verb is a verb + a particle (up, down, on, off, out…). The meaning is often different from the verb alone: give up = stop trying, find out = discover. Some phrasal verbs have no object (The car broke down. Don't give up!). Some are separable: with a noun object, the object can go after the particle or between the verb and the particle (turn down the offer / turn the offer down). With a pronoun (it, him, them), the pronoun must go in the middle: turn it down, not turn down it. Others are inseparable: the object always comes after the particle (look after my sister → look after her). Common mistake: 'I looked it after' is wrong; say 'I looked after it'.",
      examples: [
        { sentence: "She took up yoga last year.", note: "take up = start a new hobby" },
        { sentence: "They offered him a job in Cairo, but he turned it down.", note: "separable verb: the pronoun goes in the middle" },
        { sentence: "I put the meeting off. / I put off the meeting.", note: "separable verb with a noun: both positions are correct" },
        { sentence: "Could you look after my cat while I'm away?", note: "inseparable verb: the object comes after 'after'" },
        { sentence: "Don't give up! You're nearly there.", note: "here the phrasal verb has no object" },
        { sentence: "I found out the truth from my sister.", note: "find out = discover" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What sport has Hassan taken up?", options: ["swimming", "football", "running", "cycling"], correct: 2 },
      { question: "Who told Hassan to carry on?", options: ["his doctor", "his friend Ahmed", "Laila", "his father"], correct: 1 },
      { question: "Why can't Hassan put off his morning run?", options: ["His group would laugh at him.", "His doctor checks on him every day.", "He has to go to work early.", "The Corniche closes at seven."], correct: 0 },
      { question: "What did Hassan do when someone offered him cake?", options: ["He ate half of it.", "He took it home.", "He gave it to Laila.", "He turned it down."], correct: 3 },
    ],
    grammarExercises: [
      { question: "They offered me the job, but I ___.", options: ["turned down it", "turned it off", "down turned it", "turned it down"], correct: 3 },
      { question: "'Who will look after the baby?' 'Don't worry, my mother will ___.'", options: ["look her after", "look after her", "after her look", "look after"], correct: 1 },
      { question: "I'm tired, but I must ___ working until six.", options: ["carry on", "take up", "turn down", "set up"], correct: 0 },
      { question: "Which sentence is NOT correct?", options: ["I gave up sugar.", "I gave sugar up.", "I gave up it.", "I gave it up."], correct: 2 },
      { question: "The meeting isn't today. They've ___ until next week.", options: ["given it up", "taken it up", "found it out", "put it off"], correct: 3 },
      { question: "I didn't know her name, but I ___ from a friend.", options: ["found out", "found it", "turned out", "set up"], correct: 0 },
    ],
    examQuestions: [
      { question: "To start a new hobby is to ___ it.", options: ["give up", "take up", "put off", "turn down"], correct: 1 },
      { question: "We've ___ milk. Can you get some on your way home?", options: ["carried on", "given up", "run out of", "looked after"], correct: 2 },
      { question: "My grandparents ___ me ___ because my parents worked abroad.", options: ["brought / up", "set / up", "found / out", "put / off"], correct: 0 },
      { question: "I ___ an old photo of my father while I was cleaning.", options: ["turned down", "took up", "put off", "came across"], correct: 3 },
      { question: "Don't ___ your homework until Sunday night!", options: ["get on with", "come across", "put off", "bring up"], correct: 2 },
      { question: "Which sentence is correct?", options: ["Can you look it after?", "Can you look after it?", "Can you after look it?", "Can you it look after?"], correct: 1 },
      { question: "My uncle ___ his own company in 2015.", options: ["came across", "ran out of", "looked after", "set up"], correct: 3 },
      { question: "Do you ___ your neighbours? Yes, they're very friendly.", options: ["get on with", "give up", "run out of", "turn down"], correct: 0 },
    ],
    homeworkQuestions: [
      { question: "He ___ smoking two years ago and feels much healthier.", options: ["took up", "came across", "gave up", "set up"], correct: 2 },
      { question: "If you don't know the meaning, ask the teacher and ___.", options: ["find out", "turn down", "put off", "run out"], correct: 0 },
      { question: "Please ___. I'm listening to your story.", options: ["give up", "put off", "turn down", "carry on"], correct: 3 },
      { question: "Which sentence is correct?", options: ["She turned down it.", "She turned it down.", "She down turned it.", "She turned it up down."], correct: 1 },
    ],
    reading: {
      title: "The Reading Club on the Fourth Floor",
      text:
        "When Salma retired after thirty-five years of teaching Arabic, her children were worried about her. They thought she would feel lonely and bored. For the first few weeks, she did nothing special. She looked after her plants, watched television and visited her sister. But she soon found out that she missed being around young people.\n\n" +
        "One afternoon, she came across a box of old storybooks in a cupboard. They were the books she had read while she was bringing up her own children. That gave her an idea. She decided to set up a small reading club for the children in her building in Sidi Gaber. She put a notice next to the lift, inviting children aged seven to twelve to come to her flat every Saturday.\n\n" +
        "At first, only two children came, and Salma almost gave up. 'I felt a little silly,' she remembers. 'But my neighbour told me to carry on, and I'm glad I listened.' By the third month, fifteen children were coming every week, and they had nearly run out of space in her living room. The children got on well with each other, and some parents started joining them too.\n\n" +
        "Not everything was easy. Some children found reading boring and wanted to play on their phones instead. Salma never shouted at them. Instead, she chose funny stories and asked the children to act them out. Soon even the quietest boy in the group was asking to read aloud.\n\n" +
        "Last year, a local library offered Salma a room to use for free. She didn't turn it down. Now the club meets there twice a week, and older volunteers help her. Her children are no longer worried about her; in fact, they say she is busier than ever. 'Retiring didn't mean stopping,' Salma says with a smile. 'It meant taking up something new.'",
      questions: [
        { question: "Why were Salma's children worried when she retired?", options: ["They thought she would be lonely and bored.", "She was ill.", "She wanted to move abroad.", "She had no money."], correct: 0 },
        { question: "What did Salma miss after she retired?", options: ["her salary", "watching television", "being around young people", "her old classroom"], correct: 2 },
        { question: "What did she come across in a cupboard?", options: ["old photos", "a box of old storybooks", "her teaching certificate", "a letter from a student"], correct: 1 },
        { question: "Where did she put the notice?", options: ["at the school", "in the library", "online", "next to the lift"], correct: 3 },
        { question: "Why did Salma almost give up?", options: ["The children were noisy.", "Only two children came at first.", "Her flat was too small.", "Parents complained."], correct: 1 },
        { question: "In paragraph 3, 'run out of space' means ___.", options: ["had almost no room left", "ran out of the room", "cleaned the room", "painted the room"], correct: 0 },
        { question: "How did Salma help children who found reading boring?", options: ["She shouted at them.", "She sent them home.", "She gave them phones.", "She asked them to act out funny stories."], correct: 3 },
        { question: "What does the text suggest about the quietest boy?", options: ["He left the club.", "He didn't like stories.", "He became more confident.", "He became a teacher."], correct: 2 },
        { question: "What did the library offer Salma?", options: ["a free room", "a job", "new books", "money"], correct: 0 },
        { question: "What does Salma mean by 'Retiring didn't mean stopping'?", options: ["She wants to teach at a school again.", "Retirement can be a time to start new activities.", "She doesn't like being retired.", "She is too busy to rest."], correct: 1 },
      ],
    },
    listening: {
      transcript:
        "Hi Youssef, it's Karim. Bad news, I'm afraid. We have to put off the camping trip to Siwa until next month. My car broke down yesterday, and the mechanic says it won't be ready for two weeks. I know you were really excited about it, but please don't give up on the idea! Also, can you find out if your cousin can still lend us his tent? And I've run out of credit on my phone, so send me a WhatsApp message instead of calling. Talk soon!",
      questions: [
        { question: "Why is Karim calling?", options: ["to invite Youssef to dinner", "to ask for money", "to sell his car", "to put off the camping trip"], correct: 3 },
        { question: "Where were they planning to go?", options: ["Dahab", "Sharm El Sheikh", "Siwa", "Luxor"], correct: 2 },
        { question: "What happened to Karim's car?", options: ["It broke down.", "Someone stole it.", "He sold it.", "It was in an accident."], correct: 0 },
        { question: "What should Youssef find out?", options: ["the price of the trip", "if his cousin can lend them a tent", "the mechanic's phone number", "the weather in Siwa"], correct: 1 },
        { question: "Why should Youssef send a message instead of calling?", options: ["Karim is busy at work.", "Karim's phone is broken.", "Karim is travelling.", "Karim has run out of phone credit."], correct: 3 },
      ],
    },
    discussionQuestions: [
      { question: "Have you ever given up something difficult? Why?", modelAnswer: "I gave up learning the guitar after a few months because I didn't have enough time to practise. Now I regret it, and I'd like to take it up again.", emoji: "🏳️" },
      { question: "Who do you get on with best in your family, and why?", modelAnswer: "I get on best with my younger sister. We share the same sense of humour, and we can talk about anything.", emoji: "👨‍👩‍👦" },
      { question: "What do people often put off doing, and what can help them?", modelAnswer: "People often put off studying or going to the doctor. Making a clear plan and telling a friend about it can help them carry on.", emoji: "⏰" },
    ],
    writingPrompt:
      "Write a short story of 120–150 words about someone who took up a new hobby and nearly gave it up. Use at least eight phrasal verbs from this lesson.",
    speakingPrompt:
      "Tell a partner about a habit you want to give up and a hobby you want to take up, and explain how you will carry on when it gets difficult.",
  },
  "b1-16": {
    levelId: "b1",
    levelLabel: "B1 Intermediate",
    lessonNumber: 16,
    title: "Although, however, despite",
    description:
      "Talk about the good and bad sides of trips and places, joining contrasting ideas with although, even though, however, despite and in spite of.",
    vocabulary: [
      { word: "breathtaking", meaning: "extremely beautiful or surprising", example: "The view of the desert at sunset was breathtaking.", emoji: "🌅", arabic: "يخطف الأنفاس / مذهل" },
      { word: "peaceful", meaning: "quiet and calm", example: "The village was so peaceful that we could hear the birds.", emoji: "🕊️", arabic: "هادئ" },
      { word: "crowded", meaning: "full of people", example: "The beach is always crowded during the Eid holiday.", emoji: "👥", arabic: "مزدحم" },
      { word: "convenient", meaning: "easy to use or near to where you need it", example: "The hotel is very convenient because it's next to the station.", emoji: "👍", arabic: "مناسب / مريح" },
      { word: "affordable", meaning: "not too expensive; cheap enough for people to pay", example: "We found an affordable guesthouse in Fayoum.", emoji: "🏷️", arabic: "بسعر معقول" },
      { word: "delay", meaning: "a time when something happens later than planned", example: "There was a two-hour delay because of the sandstorm.", emoji: "⏱️", arabic: "تأخير" },
      { word: "unexpected", meaning: "surprising because you did not think it would happen", example: "We had an unexpected visit from my uncle last night.", emoji: "😲", arabic: "غير متوقّع" },
      { word: "disappointed", meaning: "unhappy because something was not as good as you hoped", example: "I was disappointed when the museum was closed.", emoji: "😞", arabic: "مُحبَط / خائب الأمل" },
      { word: "cope with", meaning: "to deal successfully with something difficult", example: "It's hard to cope with the heat in Aswan in August.", emoji: "💪", arabic: "يتعامل مع / يتأقلم مع" },
      { word: "advantage", meaning: "something good that helps you or makes a situation better", example: "One advantage of the metro is that you avoid traffic.", emoji: "➕", arabic: "ميزة" },
      { word: "disadvantage", meaning: "something that makes a situation worse or more difficult", example: "The main disadvantage of the flat is the noise from the street.", emoji: "➖", arabic: "عيب" },
      { word: "worth it", meaning: "good or useful enough to make the effort or cost acceptable", example: "The trip was long, but it was worth it.", emoji: "💎", arabic: "يستحق العناء" },
    ],
    dialogue: [
      { speaker: "Karim", text: "How was your trip to Fayoum? I saw your photos. They look breathtaking!" },
      { speaker: "Mariam", text: "It was amazing, although the journey was terrible." },
      { speaker: "Karim", text: "Why? What happened?" },
      { speaker: "Mariam", text: "Our bus broke down on the desert road. However, the driver fixed it in an hour." },
      { speaker: "Karim", text: "That's lucky. Was it very hot?" },
      { speaker: "Mariam", text: "Yes, but despite the heat, we went to the waterfalls at Wadi El Rayan." },
      { speaker: "Karim", text: "Weren't they crowded? It was a holiday weekend." },
      { speaker: "Mariam", text: "A bit, but in spite of the crowds, the lake was really peaceful in the evening." },
      { speaker: "Karim", text: "And where did you stay?" },
      { speaker: "Mariam", text: "In a small guesthouse in Tunis village. Even though it was simple, it was very clean and affordable." },
      { speaker: "Karim", text: "Would you go again?" },
      { speaker: "Mariam", text: "Definitely. Despite the delay, it was totally worth it." },
    ],
    grammar: {
      title: "Contrast linkers: although, even though, however, despite, in spite of",
      explanation:
        "We use contrast linkers to join two ideas that are surprising together. Although and even though are followed by a clause (subject + verb): 'Although it was raining, we went out.' Even though makes the contrast stronger. Despite and in spite of are followed by a noun or an -ing form, not a clause: 'Despite the rain, we went out.' / 'In spite of feeling tired, she finished the race.' However connects two sentences. It usually comes at the start of the second sentence and is followed by a comma: 'The hotel was cheap. However, it was very clean.' Common mistakes: do not say 'despite of', and do not use although and but in the same sentence ('Although it was late, but we stayed' is wrong). To use a clause after despite, say 'despite the fact that…'.",
      examples: [
        { sentence: "Although the hotel was small, it was very comfortable.", note: "although + clause (subject + verb)" },
        { sentence: "Even though he studied hard, he failed the driving test.", note: "even though = a stronger contrast than although" },
        { sentence: "Despite the traffic, we arrived on time.", note: "despite + noun (no 'of')" },
        { sentence: "In spite of having a cold, Laila went to work.", note: "in spite of + -ing form" },
        { sentence: "The flight was delayed. However, the airline gave us free meals.", note: "however starts the second sentence and is followed by a comma" },
        { sentence: "Despite the fact that it was expensive, we bought the tickets.", note: "despite the fact that + clause" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What was bad about Mariam's trip?", options: ["the guesthouse", "the journey", "the food", "the waterfalls"], correct: 1 },
      { question: "How long did the driver take to fix the bus?", options: ["ten minutes", "all day", "three hours", "an hour"], correct: 3 },
      { question: "What was the lake like in the evening?", options: ["peaceful", "crowded", "dirty", "cold"], correct: 0 },
      { question: "What does Mariam say about the guesthouse?", options: ["It was expensive and dirty.", "It was big and noisy.", "It was simple but clean and affordable.", "It was far from the village."], correct: 2 },
    ],
    grammarExercises: [
      { question: "___ the rain, we played football on the beach.", options: ["Despite", "Although", "However", "Even though"], correct: 0 },
      { question: "___ he was tired, he helped his mother cook iftar.", options: ["Despite", "In spite of", "Although", "However"], correct: 2 },
      { question: "The phone is expensive. ___, it has a great camera.", options: ["Although", "However", "Despite", "In spite"], correct: 1 },
      { question: "Which sentence is correct?", options: ["Despite of the noise, I slept well.", "Although it was late, but we stayed.", "Despite it was cold, we swam.", "In spite of the cold, we swam."], correct: 3 },
      { question: "In spite of ___ a lot, she didn't win the race.", options: ["training", "she trained", "train", "to train"], correct: 0 },
      { question: "We enjoyed the trip ___ the fact that it rained every day.", options: ["although", "however", "despite", "even though"], correct: 2 },
    ],
    examQuestions: [
      { question: "The view from the top of the mountain was ___. I couldn't stop taking photos.", options: ["crowded", "affordable", "disappointed", "breathtaking"], correct: 3 },
      { question: "The beach was so ___ that we couldn't find a place to sit.", options: ["peaceful", "crowded", "convenient", "affordable"], correct: 1 },
      { question: "___ the long queue, we bought the tickets in ten minutes.", options: ["Although", "However", "Despite", "Even though"], correct: 2 },
      { question: "The flat is small. ___, it's close to my office.", options: ["However", "Although", "Despite", "In spite of"], correct: 0 },
      { question: "There was a two-hour ___ because of the bad weather.", options: ["advantage", "delay", "worth", "view"], correct: 1 },
      { question: "___ she doesn't speak Arabic well, she loves living in Alexandria.", options: ["Despite", "However", "In spite of", "Even though"], correct: 3 },
      { question: "One ___ of living near work is that you don't waste time in traffic.", options: ["advantage", "disadvantage", "delay", "worth"], correct: 0 },
      { question: "I was ___ when the museum was closed, because I had travelled so far.", options: ["breathtaking", "convenient", "disappointed", "unexpected"], correct: 2 },
    ],
    homeworkQuestions: [
      { question: "Although ___, the restaurant was full.", options: ["the high prices", "it was expensive", "being expensive", "the expensive"], correct: 1 },
      { question: "The tickets were expensive, but the concert was ___.", options: ["cope with", "an advantage", "worth it", "despite"], correct: 2 },
      { question: "___ feeling nervous, Omar gave a great presentation.", options: ["Despite", "Although", "However", "Even though"], correct: 0 },
      { question: "It's not easy to ___ the heat in Aswan in August.", options: ["advantage", "worth", "delay", "cope with"], correct: 3 },
    ],
    reading: {
      title: "A Year by the Sea",
      text:
        "When Ahmed left Aswan to study at Alexandria University, everyone told him he would love the sea. Although he had seen photos of the Corniche many times, nothing prepared him for the real thing. On his first evening, he walked along the seafront for three hours without feeling tired at all. The view of the waves under the orange sky was breathtaking.\n\n" +
        "However, the first few weeks were not easy. Ahmed had always lived in a quiet neighbourhood where everyone knew each other. Alexandria was much bigger and more crowded. The microbuses were noisy, and the traffic near Raml Station seemed impossible to cross. Despite the advantages of city life, he often felt lonely in his small rented room.\n\n" +
        "The weather was another surprise. In Aswan, winter is warm and sunny. In Alexandria, Ahmed found out that winter can be cold, windy and very wet. In spite of wearing two jumpers, he was freezing during his first storm. His mother laughed on the phone and told him to buy a proper coat.\n\n" +
        "Little by little, things got better. Even though his classes were difficult, he made friends with two students from his course, Karim and Omar. They showed him cheap places to eat, like a small restaurant in Mansheya that sells the best fried fish he has ever tasted. They also taught him how to cope with the tram system, which is slow but affordable and convenient.\n\n" +
        "Now, a year later, Ahmed feels at home. He still misses the peaceful Nile and his family's cooking. Nevertheless, he has learnt to love the energy of the city. 'Alexandria has disadvantages, of course,' he says. 'It's crowded and the winter is wet. However, I wouldn't change my decision. Despite all the difficulties, moving here was worth it.'",
      questions: [
        { question: "Why did Ahmed move to Alexandria?", options: ["to work at the port", "to live with his cousins", "to study at university", "to open a restaurant"], correct: 2 },
        { question: "How did he feel about the Corniche on his first evening?", options: ["He thought the view was breathtaking.", "He thought it was too crowded.", "He was disappointed.", "He was scared of the waves."], correct: 0 },
        { question: "What was Ahmed's neighbourhood in Aswan like?", options: ["It was more crowded.", "It had more traffic.", "It was by the sea.", "It was quiet, and everyone knew each other."], correct: 3 },
        { question: "Why did Ahmed probably feel lonely at first?", options: ["He had no phone.", "He didn't know anyone in the big city yet.", "His classes were online.", "His family visited too often."], correct: 1 },
        { question: "What surprised Ahmed about winter in Alexandria?", options: ["It was cold, windy and wet.", "It was warm and sunny.", "It never rained.", "It was very short."], correct: 0 },
        { question: "In paragraph 3, 'freezing' means ___.", options: ["very hungry", "very wet", "very cold", "very tired"], correct: 2 },
        { question: "Who helped Ahmed feel more at home?", options: ["his mother", "two students from his course", "his teacher", "his neighbour"], correct: 1 },
        { question: "What does the text say about the tram?", options: ["It is fast and expensive.", "It is always empty.", "It doesn't go to Mansheya.", "It is slow but affordable and convenient."], correct: 3 },
        { question: "What does Ahmed still miss?", options: ["the fried fish", "the winter storms", "the peaceful Nile and his family's cooking", "the microbuses"], correct: 2 },
        { question: "What is Ahmed's final opinion?", options: ["Moving to Alexandria was worth it.", "He wants to go back to Aswan.", "Alexandria has no disadvantages.", "He regrets his decision."], correct: 0 },
      ],
    },
    listening: {
      transcript:
        "Good evening, this is the travel news. Although the weather is sunny along the north coast, there is heavy traffic on the Alexandria to Marsa Matrouh road because of an accident near El Alamein. Despite the delays, the road is still open. However, drivers should expect to wait about forty minutes. Trains from Alexandria to Cairo are running normally, in spite of last night's storm. Finally, Borg El Arab Airport reports that even though two flights were delayed this morning, all evening flights will leave on time.",
      questions: [
        { question: "What is the weather like on the north coast?", options: ["rainy", "sunny", "stormy", "foggy"], correct: 1 },
        { question: "Why is there heavy traffic?", options: ["a football match", "road works", "a festival", "an accident near El Alamein"], correct: 3 },
        { question: "How long should drivers expect to wait?", options: ["ten minutes", "two hours", "about forty minutes", "all evening"], correct: 2 },
        { question: "How are the trains from Alexandria to Cairo running?", options: ["normally", "late", "not at all", "only in the morning"], correct: 0 },
        { question: "What does the airport say about the evening flights?", options: ["They are cancelled.", "They will leave on time.", "They are delayed by two hours.", "They will go to Cairo instead."], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "What are the advantages and disadvantages of living in a big city?", modelAnswer: "Although big cities have more jobs and entertainment, they are also crowded and noisy. However, I still prefer them because life is never boring.", emoji: "🏙️" },
      { question: "Tell us about a trip that was good despite some problems.", modelAnswer: "Last summer we went to Marsa Matrouh. Despite a flat tyre on the way, we had a wonderful time because the sea was so clear.", emoji: "🧳" },
      { question: "Is it better to travel cheaply or comfortably? Why?", modelAnswer: "Even though comfortable hotels are nice, I prefer travelling cheaply. That way I can travel more often and meet more local people.", emoji: "💸" },
    ],
    writingPrompt:
      "Write a paragraph of about 120 words comparing life in your hometown with life in a big city. Use although, even though, however, despite and in spite of at least once each.",
    speakingPrompt:
      "Describe a decision you made even though it was difficult, and explain its good and bad results using at least four different contrast linkers.",
  },

  "b1-17": {
    levelId: "b1",
    levelLabel: "B1 Intermediate",
    lessonNumber: 17,
    title: "So, such, too, enough",
    description:
      "Describe food, cooking and restaurants, and express degree and result with so…that, such…that, too and enough.",
    vocabulary: [
      { word: "spicy", meaning: "having a strong, hot taste from chilli or pepper", example: "This green sauce is too spicy for my little brother.", emoji: "🌶️", arabic: "حارّ (فيه شطّة)" },
      { word: "salty", meaning: "containing a lot of salt", example: "The cheese was so salty that I drank three glasses of water.", emoji: "🧂", arabic: "مالح" },
      { word: "bland", meaning: "without much taste or flavour", example: "The hospital food was bland and boring.", emoji: "😐", arabic: "بلا طعم / ماسخ" },
      { word: "crispy", meaning: "hard and making a nice sound when you bite it", example: "I love taameya when it's hot and crispy.", emoji: "🥨", arabic: "مقرمش" },
      { word: "filling", meaning: "making your stomach feel full", example: "Koshari is a very filling meal.", emoji: "🍲", arabic: "مُشبِع" },
      { word: "portion", meaning: "the amount of food for one person", example: "The portions in this restaurant are huge.", emoji: "🍽️", arabic: "حصّة (طعام)" },
      { word: "ingredient", meaning: "one of the foods you use to make a dish", example: "Lentils are the main ingredient in this soup.", emoji: "🥕", arabic: "مكوّن" },
      { word: "recipe", meaning: "instructions for cooking a dish", example: "My grandmother gave me her recipe for molokhia.", emoji: "📜", arabic: "وصفة" },
      { word: "overcooked", meaning: "cooked for too long, so it is dry or burnt", example: "The rice was overcooked and stuck to the pan.", emoji: "🔥", arabic: "مطهوّ أكثر من اللازم" },
      { word: "starving", meaning: "very hungry", example: "I didn't have breakfast, so I'm starving now.", emoji: "😫", arabic: "جائع جدًا" },
      { word: "sweet tooth", meaning: "a strong love of sweet food", example: "My father has a sweet tooth and eats basbousa every day.", emoji: "🍰", arabic: "حبّ الحلويات" },
      { word: "leftovers", meaning: "food that remains after a meal", example: "We had the leftovers from iftar for suhoor.", emoji: "🥡", arabic: "بواقي الطعام" },
    ],
    dialogue: [
      { speaker: "Omar", text: "I'm starving! Let's order quickly." },
      { speaker: "Nour", text: "This place has such fresh fish that people come from Cairo to eat here." },
      { speaker: "Omar", text: "Really? What do you recommend?" },
      { speaker: "Nour", text: "The grilled fish. But the portions are so big that I can never finish one." },
      { speaker: "Omar", text: "Don't worry. I'm hungry enough to eat two!" },
      { speaker: "Nour", text: "Be careful with the green sauce. It's too spicy for me to eat." },
      { speaker: "Omar", text: "I love spicy food. My mother's cooking is so hot that my friends cry!" },
      { speaker: "Nour", text: "Let's get some rice too. It's such a filling dish." },
      { speaker: "Omar", text: "Wow, this calamari is so crispy. Try some." },
      { speaker: "Nour", text: "Mmm, delicious. But the soup is a bit bland. It isn't salty enough." },
      { speaker: "Omar", text: "Ask for some salt. Oh no, we've ordered too much food! We can't finish it all." },
      { speaker: "Nour", text: "No problem. We'll take the leftovers home for tomorrow's lunch." },
    ],
    grammar: {
      title: "So, such, too and enough",
      explanation:
        "Use so + adjective (or adverb) and such + (a/an) + adjective + noun to make a quality stronger, often with that + a result: 'The film was so long that I fell asleep.' / 'It was such a long film that I fell asleep.' Use such without a/an for plural and uncountable nouns: 'such kind people', 'such hot weather'. Too means 'more than is good or possible'. It goes before an adjective, often with (for someone) + to-infinitive: 'The box is too heavy for me to carry.' Enough means 'as much as is needed'. It goes after an adjective or adverb but before a noun: 'old enough to drive', 'enough money'. Common mistakes: 'It was so a good day' is wrong; say 'such a good day'. 'He isn't enough old' is wrong; say 'old enough'.",
      examples: [
        { sentence: "The soup was so hot that I burnt my tongue.", note: "so + adjective + that + result" },
        { sentence: "It was such a delicious meal that we ordered it again.", note: "such a + adjective + singular noun" },
        { sentence: "They are such friendly neighbours.", note: "such + adjective + plural noun (no 'a')" },
        { sentence: "This tea is too sweet for me to drink.", note: "too + adjective + for + person + to-infinitive" },
        { sentence: "Is the water warm enough to swim in?", note: "adjective + enough" },
        { sentence: "We don't have enough chairs for all the guests.", note: "enough + noun" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "Why do people come from Cairo to eat at this restaurant?", options: ["It's cheap.", "It's near the station.", "It has a famous chef.", "It has very fresh fish."], correct: 3 },
      { question: "What problem does Nour have with the grilled fish?", options: ["The portions are so big that she can't finish one.", "It's too salty.", "It's too expensive.", "It's always overcooked."], correct: 0 },
      { question: "Why doesn't Nour eat the green sauce?", options: ["It's too sweet.", "It's too spicy for her.", "It's cold.", "It has fish in it."], correct: 1 },
      { question: "What will they do with the extra food?", options: ["give it to the waiter", "throw it away", "take it home for lunch the next day", "eat it all"], correct: 2 },
    ],
    grammarExercises: [
      { question: "It was ___ hot day that we stayed inside.", options: ["so", "such a", "too", "enough"], correct: 1 },
      { question: "The tea was ___ sweet that I couldn't drink it.", options: ["such", "enough", "so", "such a"], correct: 2 },
      { question: "He's not old ___ to drive a car.", options: ["enough", "too", "so", "such"], correct: 0 },
      { question: "This bag is ___ heavy for me to carry.", options: ["enough", "such", "so much", "too"], correct: 3 },
      { question: "Which sentence is correct?", options: ["We don't have money enough.", "We don't have enough money.", "We don't have too money.", "We don't have such money enough."], correct: 1 },
      { question: "They are ___ kind people. They always help us.", options: ["such", "such a", "so", "too"], correct: 0 },
    ],
    examQuestions: [
      { question: "This soup has no taste. It's really ___.", options: ["crispy", "spicy", "bland", "filling"], correct: 2 },
      { question: "Can I have your mother's ___ for basbousa? I want to make it.", options: ["portion", "leftovers", "ingredient", "recipe"], correct: 3 },
      { question: "I haven't eaten all day. I'm ___!", options: ["starving", "salty", "bland", "crispy"], correct: 0 },
      { question: "The film was ___ boring that half the audience left.", options: ["such", "so", "too", "enough"], correct: 1 },
      { question: "The meat was dry and hard because it was ___.", options: ["filling", "crispy", "spicy", "overcooked"], correct: 3 },
      { question: "Is your English good ___ to study abroad?", options: ["too", "so", "enough", "such"], correct: 2 },
      { question: "It was ___ a long journey that we slept in the car.", options: ["so", "such", "too", "very"], correct: 1 },
      { question: "Flour, eggs and sugar are the main ___ in this cake.", options: ["ingredients", "recipes", "portions", "leftovers"], correct: 0 },
    ],
    homeworkQuestions: [
      { question: "The coffee was too hot ___.", options: ["to drink", "for drinking it", "that I drink", "drink"], correct: 0 },
      { question: "She has a ___. She eats chocolate every day.", options: ["portion", "recipe", "leftover", "sweet tooth"], correct: 3 },
      { question: "There were ___ many people that we couldn't get in.", options: ["such", "so", "too", "enough"], correct: 1 },
      { question: "We had ___ weather that we spent every day at the beach.", options: ["so lovely", "such a lovely", "such lovely", "too lovely"], correct: 2 },
    ],
    reading: {
      title: "The Day I Cooked for Twenty People",
      text:
        "Every year, my grandmother cooks iftar for the whole family on the first day of Ramadan. This year, she hurt her arm, so she asked me to do it. I was so surprised that I almost said no. I'm twenty-two and I can make tea and eggs, but I had never cooked for twenty people before.\n\n" +
        "My grandmother gave me her recipes and a long list of ingredients. On the morning of the first day, I went to the market with my sister Salma. The market was so crowded that we needed two hours to buy everything: rice, vegetables, chicken, dates and everything for her famous molokhia.\n\n" +
        "The cooking started at noon. At first, everything went wrong. The rice was too salty, so I had to make it again. Then I left the chicken in the oven for too long and it was overcooked on one side. My grandmother sat in the kitchen and gave instructions. 'Not enough garlic!' she said. 'The molokhia needs more.' I added more, and she finally smiled.\n\n" +
        "By sunset, everyone was starving. When we heard the call to prayer, we broke our fast with dates and water, and then I brought out the food. My uncle Hassan, who has such a big appetite that he usually eats three plates, said the chicken was delicious. My cousins loved the crispy potatoes, although my little brother said the soup was too spicy for him.\n\n" +
        "At the end of the meal, there were enough leftovers for the next two days. My grandmother hugged me and said that I was such a good cook that she would let me do it again next year. I'm not sure if that was a reward or a punishment! But I learnt that cooking for your family is hard work, and it is also a kind of love.",
      questions: [
        { question: "Why did the writer cook iftar this year?", options: ["He wanted to learn cooking.", "His mother was travelling.", "He wanted to surprise everyone.", "His grandmother had hurt her arm."], correct: 3 },
        { question: "How did the writer feel when his grandmother asked him?", options: ["angry", "very surprised", "bored", "excited"], correct: 1 },
        { question: "Why did shopping take two hours?", options: ["The market was very crowded.", "They forgot the list.", "The shops were closed.", "Salma was late."], correct: 0 },
        { question: "What was wrong with the rice?", options: ["It was overcooked.", "It was bland.", "It was too salty.", "It was cold."], correct: 2 },
        { question: "What did the grandmother say about the molokhia?", options: ["It was too spicy.", "It needed more garlic.", "It was perfect.", "It was too salty."], correct: 1 },
        { question: "Uncle Hassan 'has such a big appetite'. This means he ___.", options: ["doesn't like food", "is very tall", "cooks a lot", "usually eats a lot"], correct: 3 },
        { question: "Who thought the soup was too spicy?", options: ["the writer's little brother", "Uncle Hassan", "the grandmother", "Salma"], correct: 0 },
        { question: "How much food was left at the end?", options: ["none", "only some dates", "enough for the next two days", "enough for one more person"], correct: 2 },
        { question: "What did the grandmother say at the end?", options: ["He should never cook again.", "He could cook again next year.", "The food was too salty.", "She would cook the next day."], correct: 1 },
        { question: "What is the writer's main message?", options: ["Cooking for your family is hard work, but it is also a kind of love.", "Molokhia is very difficult to make.", "Markets are too crowded in Ramadan.", "Grandmothers are always the best cooks."], correct: 0 },
      ],
    },
    listening: {
      transcript:
        "Welcome back to Quick Kitchen! Today we're making taameya, and it's so easy that even beginners can do it. You need fava beans, onion, garlic, fresh herbs and some spices. Make sure the beans are soaked overnight. If they aren't soft enough, the taameya will break. Don't make the balls too big, or they won't cook in the middle. Fry them in hot oil for about three minutes until they're golden and crispy. It's such a filling breakfast that you won't be hungry until lunch!",
      questions: [
        { question: "What are they making?", options: ["koshari", "fiteer", "taameya", "basbousa"], correct: 2 },
        { question: "How difficult is the recipe?", options: ["It's easy enough for beginners.", "It's very difficult.", "It needs a special machine.", "It takes all day."], correct: 0 },
        { question: "What happens if the beans aren't soft enough?", options: ["The taameya will be bland.", "The taameya will be too spicy.", "The taameya will burn.", "The taameya will break."], correct: 3 },
        { question: "How long do you fry them?", options: ["one minute", "about three minutes", "ten minutes", "half an hour"], correct: 1 },
        { question: "Why is taameya a good breakfast, according to the speaker?", options: ["It's cheap.", "It's sweet.", "It's so filling that you won't be hungry until lunch.", "It's made for children."], correct: 2 },
      ],
    },
    discussionQuestions: [
      { question: "What dish is so delicious that you could eat it every day?", modelAnswer: "Koshari is so delicious that I could eat it every day. It's cheap, filling and full of flavour, especially with extra spicy sauce.", emoji: "🍲" },
      { question: "Are you good enough at cooking to make a full meal for your family?", modelAnswer: "I'm not good enough yet, but I can make simple dishes like eggs and pasta. I'd like to learn my mother's recipes before I leave home.", emoji: "🧑‍🍳" },
      { question: "Is street food too unhealthy to eat often? Why or why not?", modelAnswer: "Some street food is too oily to eat every day. However, dishes like ful are healthy enough if you don't add too much oil.", emoji: "🌯" },
    ],
    writingPrompt:
      "Write a review of a restaurant or café you know in 100–120 words. Use so…that, such…that, too and enough at least twice each.",
    speakingPrompt:
      "Describe the best and the worst meals you have ever eaten, and explain why, using so, such, too and enough in your answer.",
  },

  "b1-18": {
    levelId: "b1",
    levelLabel: "B1 Intermediate",
    lessonNumber: 18,
    title: "Isn't it? Do you know where…?",
    description:
      "Check information with question tags and ask polite indirect questions when you need help as a visitor or tourist.",
    vocabulary: [
      { word: "tourist information", meaning: "an office where visitors can get help and information about a place", example: "Let's ask at tourist information where the museum is.", emoji: "ℹ️", arabic: "مكتب الاستعلامات السياحية" },
      { word: "opening hours", meaning: "the times when a shop, museum or office is open", example: "The opening hours are from nine to five, except Fridays.", emoji: "🕘", arabic: "مواعيد العمل" },
      { word: "entrance fee", meaning: "the money you pay to go into a place", example: "The entrance fee for students is half price.", emoji: "🎟️", arabic: "رسوم الدخول" },
      { word: "guided tour", meaning: "a visit with a guide who explains things", example: "We joined a guided tour of the Citadel of Qaitbay.", emoji: "🧑‍🏫", arabic: "جولة مع مرشد" },
      { word: "exhibition", meaning: "a show of art or objects in a museum or gallery", example: "There's a new exhibition of old photographs at the library.", emoji: "🖼️", arabic: "معرض" },
      { word: "souvenir", meaning: "something you buy to remember a place", example: "I bought a small papyrus as a souvenir of Luxor.", emoji: "🎁", arabic: "تذكار" },
      { word: "brochure", meaning: "a small book with pictures and information", example: "The hotel gave us a brochure with a map of the city.", emoji: "📖", arabic: "كُتيّب (دعائي)" },
      { word: "nearby", meaning: "not far away", example: "Is there a pharmacy nearby?", emoji: "📍", arabic: "قريب / بالقرب" },
      { word: "sightseeing", meaning: "visiting famous or interesting places as a tourist", example: "We spent the whole day sightseeing in Old Cairo.", emoji: "📸", arabic: "مشاهدة المعالم السياحية" },
      { word: "recommend", meaning: "to say that something is good and someone should try it", example: "Can you recommend a good fish restaurant?", emoji: "👌", arabic: "يوصي بـ / يرشّح" },
      { word: "available", meaning: "free to use, buy or book", example: "Are there any rooms available for tonight?", emoji: "✅", arabic: "متاح" },
      { word: "discount", meaning: "a lower price than usual", example: "Students get a discount if they show their card.", emoji: "💲", arabic: "خصم" },
    ],
    dialogue: [
      { speaker: "Hassan", text: "Alexandria is beautiful, isn't it?" },
      { speaker: "Salma", text: "It is! You haven't been to the Roman Theatre yet, have you?" },
      { speaker: "Hassan", text: "No, I haven't. Do you know what time it closes?" },
      { speaker: "Salma", text: "I think it closes at five, but let's ask at tourist information." },
      { speaker: "Hassan", text: "Excuse me, could you tell me how much the entrance fee is for the Roman Theatre?" },
      { speaker: "Youssef", text: "Of course. There's a normal price, and there's a discount for students." },
      { speaker: "Hassan", text: "I'm a student, so I can get the discount, can't I?" },
      { speaker: "Youssef", text: "Yes, you just need to show your student card." },
      { speaker: "Salma", text: "Do you know if there are any guided tours today?" },
      { speaker: "Youssef", text: "There's one at two o'clock. Let me check whether places are still available. Yes, there are three left." },
      { speaker: "Hassan", text: "Perfect. And could you tell me where we can buy souvenirs nearby?" },
      { speaker: "Youssef", text: "There's a small market behind the theatre. Here's a brochure with a map." },
      { speaker: "Hassan", text: "Thanks a lot. That was easy, wasn't it?" },
    ],
    grammar: {
      title: "Question tags and indirect questions",
      explanation:
        "Question tags are short questions at the end of a statement. We use them to check information or to ask someone to agree. A positive statement takes a negative tag, and a negative statement takes a positive tag: 'You're Egyptian, aren't you?' / 'He doesn't eat meat, does he?' Use the same auxiliary verb (be, have, can, will…), or do/does/did when there is no auxiliary: 'She lives here, doesn't she?' Note the special form 'I'm late, aren't I?' Indirect questions sound more polite. They start with phrases like 'Could you tell me…', 'Do you know…' or 'I wonder…' and use statement word order with no do/does/did: 'Where is the station?' becomes 'Do you know where the station is?' For yes/no questions, use if or whether. Common mistake: 'Can you tell me where is the bank?' is wrong; say 'where the bank is'.",
      examples: [
        { sentence: "It's hot today, isn't it?", note: "positive statement → negative tag" },
        { sentence: "You didn't call Omar, did you?", note: "negative statement → positive tag" },
        { sentence: "Laila works at the museum, doesn't she?", note: "no auxiliary in the statement → use does/doesn't" },
        { sentence: "I'm on the right bus, aren't I?", note: "I am → aren't I" },
        { sentence: "Could you tell me where the ticket office is?", note: "indirect question: statement word order" },
        { sentence: "Do you know if the museum is open on Fridays?", note: "indirect yes/no question with if" },
        { sentence: "I wonder what time the tour starts.", note: "no 'does' in an indirect question" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What does Hassan want to know first?", options: ["where the market is", "how to get to Cairo", "what time the Roman Theatre closes", "if Salma likes the sea"], correct: 2 },
      { question: "How can Hassan get a discount?", options: ["by booking online", "by showing his student card", "by going on a tour", "by coming in the morning"], correct: 1 },
      { question: "How many places are left on the guided tour?", options: ["none", "two", "five", "three"], correct: 3 },
      { question: "Where can they buy souvenirs?", options: ["at a small market behind the theatre", "at the tourist information desk", "at the train station", "in a big shopping centre"], correct: 0 },
    ],
    grammarExercises: [
      { question: "You're from Alexandria, ___?", options: ["are you", "isn't it", "don't you", "aren't you"], correct: 3 },
      { question: "She doesn't like spicy food, ___?", options: ["does she", "doesn't she", "is she", "isn't she"], correct: 0 },
      { question: "Could you tell me where ___?", options: ["is the station", "does the station", "the station is", "the station does be"], correct: 2 },
      { question: "They went to Luxor last year, ___?", options: ["weren't they", "didn't they", "don't they", "did they"], correct: 1 },
      { question: "Do you know ___ the shop is open on Friday?", options: ["if", "that", "does", "what if"], correct: 0 },
      { question: "I'm right, ___?", options: ["am not I", "isn't it", "amn't I", "aren't I"], correct: 3 },
    ],
    examQuestions: [
      { question: "The ___ for the museum is 50 pounds.", options: ["entrance fee", "souvenir", "brochure", "exhibition"], correct: 0 },
      { question: "I bought a small model of the Citadel as a ___.", options: ["brochure", "guided tour", "souvenir", "discount"], correct: 2 },
      { question: "Do you know ___ the next train leaves?", options: ["what time does", "what time", "what does time", "time what"], correct: 1 },
      { question: "You can swim, ___?", options: ["can you", "do you", "don't you", "can't you"], correct: 3 },
      { question: "There's a new ___ of old photographs at the library.", options: ["entrance fee", "souvenir", "exhibition", "opening hours"], correct: 2 },
      { question: "Is there a pharmacy ___? I need some medicine.", options: ["nearby", "available", "discount", "sightseeing"], correct: 0 },
      { question: "Could you tell me how much ___?", options: ["does this cost", "costs this", "is this cost", "this costs"], correct: 3 },
      { question: "Omar hasn't finished his homework, ___?", options: ["hasn't he", "has he", "did he", "is he"], correct: 1 },
    ],
    homeworkQuestions: [
      { question: "Let's go ___ in Old Cairo this weekend.", options: ["souvenir", "brochure", "sightseeing", "entrance"], correct: 2 },
      { question: "It was a great film, ___?", options: ["was it", "wasn't it", "didn't it", "isn't it"], correct: 1 },
      { question: "Can you tell me ___?", options: ["where the toilets are", "where are the toilets", "where do the toilets", "where the toilets do"], correct: 0 },
      { question: "Are there any tickets ___ for tonight's concert?", options: ["nearby", "discount", "sightseeing", "available"], correct: 3 },
    ],
    reading: {
      title: "Questions All Day Long",
      text:
        "Laila has worked at the tourist information desk near Raml Station for six years. Every day, hundreds of visitors stop to ask her questions. Some are Egyptians from other cities, and many are tourists from abroad. 'People think my job is easy, don't they?' she says with a smile. 'But answering questions all day needs a lot of patience.'\n\n" +
        "The most common questions are about opening hours and entrance fees. Visitors want to know when the Bibliotheca Alexandrina opens and how much the tickets for the Catacombs cost. Others ask her to recommend a good fish restaurant nearby or a place where they can buy souvenirs. In summer, she also gets many questions about the beaches and which ones are not too crowded.\n\n" +
        "Laila says that the way people ask questions makes a big difference. 'Some people just say, \"Where is the museum?\" That's fine, of course. But when someone says, \"Excuse me, could you tell me where the museum is?\" it sounds much friendlier.' She explains that indirect questions are especially useful when you are speaking to strangers, because they are softer and more polite.\n\n" +
        "She also notices that many visitors use question tags without thinking. 'They say things like, \"The tram goes to Stanley, doesn't it?\" They already think they know the answer, and they just want me to agree.' Sometimes, though, the answer is no, and she has to explain the right way to get there.\n\n" +
        "Her funniest memory is of a man from Cairo who asked her if the sea was open. 'I didn't understand at first,' she laughs. 'Then I realised he meant the beach. He wanted to know if swimming was allowed, because the waves were so high that day.'\n\n" +
        "Laila's advice for learners of English is simple: 'Don't be afraid to ask. A polite question will almost always get a kind answer.'",
      questions: [
        { question: "How long has Laila worked at the tourist information desk?", options: ["two years", "six years", "ten years", "one summer"], correct: 1 },
        { question: "Who asks Laila questions?", options: ["only foreign tourists", "only Egyptians", "students from her school", "Egyptians from other cities and tourists from abroad"], correct: 3 },
        { question: "What are the most common questions about?", options: ["opening hours and entrance fees", "train tickets", "hotels and prices", "the weather"], correct: 0 },
        { question: "What do visitors ask about the beaches in summer?", options: ["which ones are cheapest", "which ones have restaurants", "which ones are not too crowded", "how to get there by tram"], correct: 2 },
        { question: "Why does Laila like indirect questions?", options: ["They are shorter.", "They are easier to answer.", "They are more common in Egypt.", "They sound friendlier and more polite."], correct: 3 },
        { question: "According to Laila, why do people use question tags?", options: ["They don't know the answer at all.", "They think they know the answer and want her to agree.", "They want to practise English.", "They are angry."], correct: 1 },
        { question: "In paragraph 4, 'though' means ___.", options: ["however", "because", "so", "also"], correct: 0 },
        { question: "What did the man from Cairo really want to know?", options: ["if the beach had a café", "when the museum opened", "if swimming was allowed that day", "how much the beach cost"], correct: 2 },
        { question: "Why might swimming not be allowed that day?", options: ["The waves were very high.", "It was too cold.", "The beach was closed for cleaning.", "It was a holiday."], correct: 0 },
        { question: "What is Laila's advice for learners?", options: ["Always use question tags.", "Ask only short questions.", "Learn every museum's opening hours.", "Don't be afraid to ask, and ask politely."], correct: 3 },
      ],
    },
    listening: {
      transcript:
        "Receptionist: Good morning, Alexandria National Museum. How can I help?\nCaller: Hello. Could you tell me what time the museum opens on Fridays?\nReceptionist: Of course. On Fridays we open at nine and close at four.\nCaller: Thank you. And do you know if there's a discount for school groups?\nReceptionist: Yes, school groups get fifty percent off, but you need to book a week in advance.\nCaller: That's great. The museum has a café, doesn't it?\nReceptionist: It does, on the ground floor. Is there anything else?\nCaller: No, that's all. Thanks a lot!",
      questions: [
        { question: "What does the caller want to know first?", options: ["what time the museum opens on Fridays", "where the museum is", "how much the café costs", "if the museum has a shop"], correct: 0 },
        { question: "What time does the museum close on Fridays?", options: ["at nine", "at five", "at four", "at two"], correct: 2 },
        { question: "What discount do school groups get?", options: ["ten percent", "fifty percent", "free entry", "twenty-five percent"], correct: 1 },
        { question: "What must school groups do?", options: ["bring a teacher's card", "come in the morning", "pay at the door", "book a week in advance"], correct: 3 },
        { question: "Where is the café?", options: ["on the top floor", "outside the museum", "on the ground floor", "next to the ticket office"], correct: 2 },
      ],
    },
    discussionQuestions: [
      { question: "What questions do tourists in your city usually ask, and how would you answer them?", modelAnswer: "Tourists usually ask where the famous places are and how to get there. I'd answer politely and maybe show them the way on a map.", emoji: "🗺️" },
      { question: "Why is it important to ask questions politely when you travel?", modelAnswer: "Polite questions make people want to help you. When you're in a new place, kind answers can save you a lot of time and trouble.", emoji: "🙏" },
      { question: "What would you recommend a visitor to see in your city? Why?", modelAnswer: "I'd recommend the Citadel of Qaitbay because it has a wonderful view of the sea. It's also near some great fish restaurants, isn't it?", emoji: "📸" },
    ],
    writingPrompt:
      "Write eight polite questions you could ask at a tourist information desk in a new city. Use indirect questions and at least three question tags.",
    speakingPrompt:
      "Role-play a conversation at a tourist information desk: one student is a visitor and the other works there. Use at least four indirect questions and two question tags.",
  },

  "b1-19": {
    levelId: "b1",
    levelLabel: "B1 Intermediate",
    lessonNumber: 19,
    title: "Learning for life",
    description:
      "Talk about education and lifelong learning using articles (a/an, the, no article) and quantifiers such as most, all, each, every, both and neither.",
    vocabulary: [
      { word: "lifelong learning", meaning: "continuing to learn new things during your whole life", example: "My grandfather believes in lifelong learning and reads every day.", emoji: "♾️", arabic: "التعلّم مدى الحياة" },
      { word: "online course", meaning: "a course you study on the internet", example: "She's taking an online course in graphic design.", emoji: "💻", arabic: "دورة عبر الإنترنت" },
      { word: "certificate", meaning: "an official paper that shows you have finished a course", example: "Every student gets a certificate at the end of the course.", emoji: "📜", arabic: "شهادة" },
      { word: "tuition fees", meaning: "the money you pay to study at a school or university", example: "The tuition fees at private universities are very high.", emoji: "💰", arabic: "المصروفات الدراسية" },
      { word: "scholarship", meaning: "money given to a student to pay for their studies", example: "Mariam won a scholarship to study in Germany.", emoji: "🏅", arabic: "منحة دراسية" },
      { word: "lecture", meaning: "a talk given to students, especially at university", example: "The history lecture starts at nine in the main hall.", emoji: "🎤", arabic: "محاضرة" },
      { word: "assignment", meaning: "a piece of work that a student must do", example: "We have to hand in the assignment by Thursday.", emoji: "📝", arabic: "تكليف / واجب" },
      { word: "revise", meaning: "to study again what you have learnt before an exam", example: "I need to revise for my English exam this weekend.", emoji: "📖", arabic: "يراجع (للامتحان)" },
      { word: "attend", meaning: "to go to a class, lecture or event", example: "All students must attend at least eighty percent of the classes.", emoji: "🙋", arabic: "يحضر" },
      { word: "knowledge", meaning: "information and understanding that you have learnt", example: "His knowledge of Egyptian history is amazing.", emoji: "🧠", arabic: "معرفة" },
      { word: "evening class", meaning: "a class for adults that takes place in the evening", example: "My mother goes to an evening class in computer skills.", emoji: "🌙", arabic: "فصل مسائي" },
      { word: "motivation", meaning: "the strong wish or reason to do something", example: "My motivation for learning English is to find a better job.", emoji: "🔥", arabic: "دافع / حافز" },
    ],
    dialogue: [
      { speaker: "Youssef", text: "Mum, why are you studying? You finished university years ago!" },
      { speaker: "Laila", text: "I'm taking an online course in computer skills. Most jobs need them now." },
      { speaker: "Youssef", text: "Is it free?" },
      { speaker: "Laila", text: "No, but the fees aren't high. And at the end I get a certificate." },
      { speaker: "Youssef", text: "How many people are in your class?" },
      { speaker: "Laila", text: "About thirty. Most of them are older than you, and a few are retired." },
      { speaker: "Youssef", text: "Do all the students live in Egypt?" },
      { speaker: "Laila", text: "No, not all of them. Several are from other Arab countries. None of us knew each other before." },
      { speaker: "Youssef", text: "Do you have exams?" },
      { speaker: "Laila", text: "Every week there's a short assignment, and each student gets feedback from the teacher." },
      { speaker: "Youssef", text: "Both of my teachers at school say that learning never stops." },
      { speaker: "Laila", text: "They're right. The more you learn, the more you want to know." },
      { speaker: "Youssef", text: "Well, if you need help with the computer, you know where to find me!" },
    ],
    grammar: {
      title: "Articles and quantifiers",
      explanation:
        "Use a/an with a singular countable noun when you mention it for the first time or say what something is: 'She's a teacher.' Use the when the listener knows which one we mean, when there is only one, or when it has been mentioned before: 'the teacher I told you about', 'the sun'. Use no article for things in general with plural or uncountable nouns: 'Books are expensive.' 'Education is important.' We also say 'go to school' or 'go to university' with no article when we mean studying there. Quantifiers show how many or how much. Use 'most students' for people in general, but 'most of the students' for a specific group. Each and every go with a singular noun: 'Every student has a book.' Both, either and neither are for two things or people. Common mistake: 'The most people like holidays' is wrong; say 'Most people like holidays'.",
      examples: [
        { sentence: "I'm taking an online course. The course lasts ten weeks.", note: "a/an for the first mention → the for the second mention" },
        { sentence: "Education is the key to a better future.", note: "no article for an uncountable noun in general" },
        { sentence: "My brother goes to university in Mansoura.", note: "go to university = study there (no article)" },
        { sentence: "Most students prefer morning classes, but most of the students in my group prefer evenings.", note: "most + noun (general) vs most of the + noun (a specific group)" },
        { sentence: "Every student gets a certificate at the end.", note: "every + singular noun" },
        { sentence: "Neither of my brothers likes maths, but both of them love history.", note: "neither and both for two people" },
        { sentence: "None of the lectures were boring.", note: "none of + a specific group" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What kind of course is Laila taking?", options: ["an online course in computer skills", "a cooking course", "a university degree", "an English evening class"], correct: 0 },
      { question: "What will Laila get at the end of the course?", options: ["a job", "a scholarship", "a new computer", "a certificate"], correct: 3 },
      { question: "Where are several of the students from?", options: ["Alexandria", "Cairo", "other Arab countries", "Europe"], correct: 2 },
      { question: "What happens every week?", options: ["There's a long exam.", "There's a short assignment.", "The class meets in person.", "The teacher changes."], correct: 1 },
    ],
    grammarExercises: [
      { question: "My cousin is ___ engineer in Cairo.", options: ["a", "the", "an", "— (no article)"], correct: 2 },
      { question: "___ is very important for your future.", options: ["The education", "Education", "An education's", "A education"], correct: 1 },
      { question: "___ people in my class are from Alexandria, but a few are from Tanta.", options: ["Most", "The most", "Most of", "Most the"], correct: 0 },
      { question: "___ student must bring a pen to the exam.", options: ["All", "Both", "Several", "Every"], correct: 3 },
      { question: "I have two brothers, but ___ of them likes football.", options: ["both", "either", "neither", "all"], correct: 2 },
      { question: "I read ___ interesting article about online learning. ___ article said it is growing fast.", options: ["an / The", "a / The", "the / A", "an / An"], correct: 0 },
    ],
    examQuestions: [
      { question: "The money you pay to study at a school or university is called ___.", options: ["a scholarship", "tuition fees", "a lecture", "knowledge"], correct: 1 },
      { question: "I need to ___ for my exams. They start next week.", options: ["attend", "lecture", "assign", "revise"], correct: 3 },
      { question: "She won a ___, so she doesn't have to pay for university.", options: ["certificate", "motivation", "scholarship", "evening class"], correct: 2 },
      { question: "Did you ___ the lecture yesterday? I didn't see you there.", options: ["attend", "revise", "fail", "earn"], correct: 0 },
      { question: "___ of my friends have smartphones. Every one of them has one.", options: ["None", "Neither", "All", "Every"], correct: 2 },
      { question: "Is ___ moon smaller than the Earth?", options: ["a", "the", "an", "— (no article)"], correct: 1 },
      { question: "Learning that continues all through your life is called ___.", options: ["lifelong learning", "an evening class", "an assignment", "a lecture"], correct: 0 },
      { question: "We have ___ time before the train leaves, so let's get a coffee.", options: ["neither", "every", "each", "plenty of"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "I go to ___ English evening class twice a week.", options: ["the", "a", "— (no article)", "an"], correct: 3 },
      { question: "___ of the two answers is correct. They're both wrong.", options: ["Neither", "Both", "Either", "All"], correct: 0 },
      { question: "The teacher gave ___ student a different question.", options: ["all", "each", "both", "most of"], correct: 1 },
      { question: "What keeps you studying? What is your ___?", options: ["lecture", "tuition", "motivation", "certificate"], correct: 2 },
    ],
    reading: {
      title: "Never Too Old to Learn",
      text:
        "Every morning at six, Hassan drives his taxi through the streets of Alexandria. He is fifty-eight years old and has been a driver for more than thirty years. But last year, something changed. Hassan became a student again.\n\n" +
        "It all started with a tourist. A young woman got into his taxi near the Citadel and asked him a question in English. Hassan understood almost nothing. 'I felt embarrassed,' he says. 'Most drivers in my area speak a little English, but I had never learnt it at school.' That evening, he told his daughter Nour about the problem, and she suggested an online course.\n\n" +
        "At first, Hassan was not sure. He didn't have much free time, and he thought that learning a language was only for young people. However, Nour found a course with short lessons that he could do on his phone. The tuition fees were low, and every lesson lasted only fifteen minutes. Hassan started studying in the early afternoon, when there are few passengers.\n\n" +
        "The course was not easy. Each week there was an assignment, and Hassan had to record himself speaking. Several times he wanted to give up. Neither of his sons believed he would finish the course. But his motivation was strong. He practised with tourists whenever he could, and most of them were happy to help him.\n\n" +
        "Ten months later, Hassan received a certificate. It is now on the wall of his living room, next to the photos of his children's graduations. 'It isn't a university degree,' he laughs, 'but I'm very proud of it.' His English is still simple, but he can now chat with passengers, recommend restaurants and explain the history of the city.\n\n" +
        "Hassan believes that education does not stop when you leave school. 'Knowledge is like the sea,' he says. 'There is always more of it. You just need the courage to jump in.'",
      questions: [
        { question: "How long has Hassan been a taxi driver?", options: ["ten years", "twenty years", "more than thirty years", "fifty-eight years"], correct: 2 },
        { question: "What made Hassan want to learn English?", options: ["He couldn't understand a tourist's question.", "His boss told him to.", "He wanted to travel abroad.", "His daughter was learning it."], correct: 0 },
        { question: "Why was Hassan unsure at first?", options: ["The course was too expensive.", "He didn't have a phone.", "His sons laughed at him.", "He thought he was too old and had little free time."], correct: 3 },
        { question: "When did Hassan study?", options: ["late at night", "in the early afternoon", "on Fridays only", "before work at six"], correct: 1 },
        { question: "Why did he study in the early afternoon?", options: ["His daughter was at home then.", "The lessons were live at that time.", "There are few passengers then.", "He was too tired in the morning."], correct: 2 },
        { question: "In paragraph 4, 'motivation' means ___.", options: ["his teacher", "a strong reason to continue", "a type of exam", "his free time"], correct: 1 },
        { question: "What did Hassan's sons think about the course?", options: ["They helped him every day.", "They paid for it.", "They took the course with him.", "Neither of them believed he would finish."], correct: 3 },
        { question: "Where is Hassan's certificate now?", options: ["on the wall of his living room", "in his taxi", "at his daughter's house", "in a drawer"], correct: 0 },
        { question: "What can Hassan do now?", options: ["teach English at a school", "speak English perfectly", "chat with passengers and recommend restaurants", "drive tourists to Cairo every day"], correct: 2 },
        { question: "What does Hassan mean when he compares knowledge to the sea?", options: ["Learning is dangerous.", "There is always more to learn.", "He prefers swimming to studying.", "The sea is important to Alexandria."], correct: 1 },
      ],
    },
    listening: {
      transcript:
        "Good evening, and welcome to the Smouha Language Centre. Here's some information about our new evening classes. All classes start on the first of October and last twelve weeks. Each class has no more than fifteen students. Most courses meet twice a week, but the business English course meets three times. Every student will take a short test before the course to find the right level. Tuition fees can be paid in two parts. For more information, please visit the reception desk on the ground floor.",
      questions: [
        { question: "When do the classes start?", options: ["on the first of September", "next week", "at the end of October", "on the first of October"], correct: 3 },
        { question: "What is the largest number of students in a class?", options: ["ten", "fifteen", "twelve", "twenty"], correct: 1 },
        { question: "Which course meets three times a week?", options: ["business English", "all the courses", "the beginner course", "none of the courses"], correct: 0 },
        { question: "Why will every student take a test?", options: ["to get a certificate", "to win a scholarship", "to find the right level", "to finish the course"], correct: 2 },
        { question: "How can students pay the tuition fees?", options: ["only online", "in two parts", "every week", "at the end of the course"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "Should people keep learning after they finish school? Why?", modelAnswer: "Yes, because the world changes quickly and most jobs need new skills. Learning also keeps your mind active as you get older.", emoji: "📚" },
      { question: "Are online courses as good as classes in a classroom?", modelAnswer: "Online courses are convenient and usually cheaper, but I think classroom lessons are better for speaking practice. The best option is to combine both.", emoji: "💻" },
      { question: "What would you like to learn in the next five years?", modelAnswer: "I'd like to learn to play the oud. My grandfather played it, and I think music is a wonderful skill to have.", emoji: "🎯" },
    ],
    writingPrompt:
      "Write an article of 120–150 words for a school magazine about lifelong learning. Use articles carefully and at least five quantifiers such as most, each, every, both, neither and none.",
    speakingPrompt:
      "Tell your group about the best teacher or course you have ever had, explaining what made it special and what most of the students thought of it.",
  },

  "b1-20": {
    levelId: "b1",
    levelLabel: "B1 Intermediate",
    lessonNumber: 20,
    title: "Review: Writing a good email",
    description:
      "Review the main B1 grammar and write clear informal and semi-formal emails with the right greetings, polite questions and sign-offs.",
    vocabulary: [
      { word: "subject line", meaning: "the short title of an email that shows what it is about", example: "Write a clear subject line so the reader knows what your email is about.", emoji: "📌", arabic: "سطر الموضوع" },
      { word: "greeting", meaning: "the words you use to say hello at the start of a message", example: "'Dear Mr Hassan' is a polite greeting for a semi-formal email.", emoji: "👋", arabic: "تحيّة" },
      { word: "attachment", meaning: "a file that you send with an email", example: "I've sent my CV as an attachment.", emoji: "📎", arabic: "مُرفَق" },
      { word: "reply", meaning: "to answer a message or email", example: "Please reply to my email before Friday.", emoji: "↩️", arabic: "يردّ" },
      { word: "forward", meaning: "to send an email you received to another person", example: "Can you forward me the email from the teacher?", emoji: "➡️", arabic: "يعيد توجيه (رسالة)" },
      { word: "Best wishes", meaning: "a friendly way to end an informal email or card", example: "I ended my email to my cousin with 'Best wishes, Omar'.", emoji: "💐", arabic: "مع أطيب التمنيات" },
      { word: "Kind regards", meaning: "a polite way to end a semi-formal email", example: "She always ends her work emails with 'Kind regards'.", emoji: "🤝", arabic: "مع خالص التحية" },
      { word: "look forward to", meaning: "to feel happy and excited about something that will happen", example: "I look forward to hearing from you soon.", emoji: "🔜", arabic: "يتطلّع إلى" },
      { word: "enquire", meaning: "to ask for information officially", example: "I am writing to enquire about your summer course.", emoji: "❓", arabic: "يستفسر" },
      { word: "in advance", meaning: "before something happens", example: "Thank you in advance for your help.", emoji: "⏩", arabic: "مقدّمًا" },
      { word: "recipient", meaning: "the person who receives a message or email", example: "Check the recipient's address before you click 'Send'.", emoji: "📬", arabic: "المُستلِم" },
      { word: "sign off", meaning: "to end a letter or email with a phrase and your name", example: "How should I sign off an email to my manager?", emoji: "✍️", arabic: "يختم الرسالة" },
    ],
    dialogue: [
      { speaker: "Karim", text: "Nour, can you check this email? I'm writing to a language school in Cairo about their summer course." },
      { speaker: "Nour", text: "Sure. First, your subject line just says 'Hi'. That isn't clear enough." },
      { speaker: "Karim", text: "What should I write instead?" },
      { speaker: "Nour", text: "Something like 'Enquiry about the July English course'. The recipient should know what it's about immediately." },
      { speaker: "Karim", text: "OK. And I started with 'Hey guys!' Is that too informal?" },
      { speaker: "Nour", text: "Yes. It's a semi-formal email, so write 'Dear Sir or Madam', or the person's name if you know it." },
      { speaker: "Karim", text: "Then I wrote, 'What time do the classes start?'" },
      { speaker: "Nour", text: "That's fine, but an indirect question sounds more polite: 'Could you tell me what time the classes start?'" },
      { speaker: "Karim", text: "Good idea. I also attached my certificate, although I'm not sure they need it." },
      { speaker: "Nour", text: "That's OK. Just mention the attachment in the email. And how did you sign off?" },
      { speaker: "Karim", text: "'Bye bye, Karim.'" },
      { speaker: "Nour", text: "Change that to 'Kind regards'. 'Bye bye' is for messages to friends, not schools!" },
      { speaker: "Karim", text: "Thanks, Nour. When they reply, I'll forward you their email." },
    ],
    grammar: {
      title: "Informal and semi-formal emails (B1 review)",
      explanation:
        "A good email has a clear subject line, a greeting, short paragraphs, a closing sentence and a sign-off. In an informal email to a friend, use 'Hi Omar,', contractions (I'm, can't), phrasal verbs and friendly phrases like 'Thanks for your message' and 'Write back soon!', then sign off with 'Love' or 'Best wishes'. In a semi-formal email, for example to a school or a manager, use 'Dear Mr Hassan,' or 'Dear Sir or Madam,', fewer contractions, polite indirect questions ('Could you tell me whether…?') and linkers such as however and although. End with 'I look forward to hearing from you' and 'Kind regards'. Common mistake: 'I look forward to hear from you' is wrong, because to is a preposition here; say 'I look forward to hearing from you'.",
      examples: [
        { sentence: "Hi Salma, thanks for your message! Sorry I didn't reply sooner.", note: "informal opening with contractions" },
        { sentence: "Dear Sir or Madam, I am writing to enquire about your summer English course.", note: "semi-formal opening: give the reason for writing" },
        { sentence: "Could you tell me whether the course includes a certificate?", note: "polite indirect question (review of lesson 18)" },
        { sentence: "Although I have studied English for three years, I still need to improve my writing.", note: "contrast linker (review of lesson 16)" },
        { sentence: "My teacher said that your school was the best in Cairo.", note: "reported statement (review of lesson 12)" },
        { sentence: "I look forward to hearing from you. Kind regards, Karim Adel", note: "semi-formal ending: look forward to + -ing" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What was wrong with Karim's subject line?", options: ["It was too long.", "It just said 'Hi', which isn't clear.", "It had spelling mistakes.", "It was in Arabic."], correct: 1 },
      { question: "Which greeting does Nour suggest?", options: ["Hey guys!", "Hi everyone,", "Dear Sir or Madam,", "Hello my friends,"], correct: 2 },
      { question: "Why should Karim use an indirect question?", options: ["It sounds more polite.", "It is shorter.", "It is more informal.", "The school asked for it."], correct: 0 },
      { question: "What will Karim do when the school replies?", options: ["delete the email", "call the school", "travel to Cairo", "forward the reply to Nour"], correct: 3 },
    ],
    grammarExercises: [
      { question: "I look forward to ___ from you.", options: ["hear", "heard", "be hearing", "hearing"], correct: 3 },
      { question: "Which is the best greeting for an email to a school when you don't know the person's name?", options: ["Dear Sir or Madam,", "Hey!", "Hi guys,", "What's up,"], correct: 0 },
      { question: "Could you tell me when ___?", options: ["does the course start", "starts the course", "the course starts", "do the course start"], correct: 2 },
      { question: "The teacher ___ that our emails were too informal.", options: ["told", "said", "asked", "spoke"], correct: 1 },
      { question: "___ I've studied English for years, I find writing emails difficult.", options: ["Despite", "However", "In spite of", "Although"], correct: 3 },
      { question: "This is the school ___ my cousin studied last summer.", options: ["where", "which", "who", "whose"], correct: 0 },
    ],
    examQuestions: [
      { question: "A file that you send with an email is an ___.", options: ["recipient", "greeting", "attachment", "enquiry"], correct: 2 },
      { question: "I'm writing to ___ about the price of the course.", options: ["enquire", "forward", "sign off", "attach"], correct: 0 },
      { question: "Please send the documents by Monday. Thank you ___.", options: ["in front", "in time", "in case", "in advance"], correct: 3 },
      { question: "The person who receives an email is the ___.", options: ["sender", "recipient", "subject", "greeting"], correct: 1 },
      { question: "Which sign-off is best for an email to your manager?", options: ["Kind regards,", "Love,", "Bye bye,", "See ya,"], correct: 0 },
      { question: "She asked me ___ the attachment.", options: ["if had I opened", "had I opened", "if I had opened", "that had I opened"], correct: 2 },
      { question: "My friend Omar is the person ___ I can always rely on.", options: ["whose", "where", "which", "who"], correct: 3 },
      { question: "We went to the beach ___ the cold weather.", options: ["although", "despite", "however", "even though"], correct: 1 },
    ],
    homeworkQuestions: [
      { question: "Which sentence is best for an informal email to a friend?", options: ["Thanks for your message. It was great to hear from you!", "I am writing to enquire about your services.", "I look forward to your prompt reply.", "Please find attached the requested documents."], correct: 0 },
      { question: "Can you ___ me the email from the teacher? I didn't get it.", options: ["reply", "forward", "enquire", "attach"], correct: 1 },
      { question: "Write a clear ___ so the recipient knows what your email is about.", options: ["sign-off", "greeting", "attachment", "subject line"], correct: 3 },
      { question: "Thanks for helping me. I really enjoyed ___ to you yesterday.", options: ["to talk", "talk", "talking", "talked"], correct: 2 },
    ],
    reading: {
      title: "An Email from Cairo",
      text:
        "Subject: Big news from Cairo!\n\nHi Salma,\n\n" +
        "Thanks so much for your message, and sorry I didn't reply sooner. It's been such a busy month that I've hardly had time to breathe! You asked me how my new life in Cairo was going, so here's a proper update.\n\n" +
        "As you know, I started my training course at the hospital three weeks ago. The other trainees are really friendly, although most of them are from Upper Egypt, so they make fun of my Alexandrian accent all the time. Our supervisor, Dr Farida, is the kind of teacher who expects a lot but always explains things clearly. On the first day, she told us that we would work long hours and that we should never be afraid to ask questions. She was right about the long hours!\n\n" +
        "The flat I'm sharing is in Dokki, not far from the hospital. My flatmate, Laila, is a pharmacist whose family comes from Tanta, so we eat a lot of fiteer at the weekend. The only problem is the traffic. Even though the hospital is only three kilometres away, it sometimes takes me forty minutes to get there. I'm thinking of buying a bicycle, but my mother has asked me not to, because she thinks it's too dangerous.\n\n" +
        "Anyway, enough about me. How's your new job at the bank going? Have you found out whether you can work from home on Thursdays? And are you still going to that cooking class on Sundays? I want to hear everything.\n\n" +
        "I'll be back in Alexandria for Eid, so let's meet at our favourite café in Stanley and have a long chat. I've attached a few photos of the hospital and my flat so you can see where I spend my life now!\n\n" +
        "Write back soon,\nMariam",
      questions: [
        { question: "What is the main purpose of Mariam's email?", options: ["to apply for a job", "to complain about Cairo", "to invite Salma to Cairo", "to give Salma news about her new life"], correct: 3 },
        { question: "Why does Mariam apologise at the start?", options: ["She forgot Salma's birthday.", "She didn't reply sooner.", "She can't come for Eid.", "She lost Salma's photos."], correct: 1 },
        { question: "Why do the other trainees make fun of Mariam?", options: ["because of her Alexandrian accent", "because she is always late", "because she asks many questions", "because she can't cook"], correct: 0 },
        { question: "What did Dr Farida tell the trainees on the first day?", options: ["They would have every Thursday off.", "They should not ask questions.", "They would work long hours and should ask questions.", "They would work from home."], correct: 2 },
        { question: "Who is Laila?", options: ["Mariam's supervisor", "Mariam's flatmate, a pharmacist", "Salma's sister", "a trainee from Upper Egypt"], correct: 1 },
        { question: "Why doesn't Mariam's mother want her to buy a bicycle?", options: ["It's too expensive.", "The flat is too small.", "The hospital is too far.", "She thinks it's too dangerous."], correct: 3 },
        { question: "Which question does Mariam ask Salma?", options: ["whether she can work from home on Thursdays", "whether she likes Cairo", "whether she has a bicycle", "whether she has visited the hospital"], correct: 0 },
        { question: "Where does Mariam suggest meeting?", options: ["at the hospital", "at Salma's bank", "at their favourite café in Stanley", "at a cooking class"], correct: 2 },
        { question: "What has Mariam attached to the email?", options: ["her CV", "a certificate", "a map of Cairo", "photos of the hospital and her flat"], correct: 3 },
        { question: "Which phrase shows that this is an informal email?", options: ["Write back soon", "Dear Sir or Madam", "I am writing to enquire", "Kind regards"], correct: 0 },
      ],
    },
    listening: {
      transcript:
        "Hello, this is Salma Hassan from the Nile Language Academy, calling for Karim Adel. Thank you for your email about our July English course, and I'm sorry we couldn't reply sooner. To answer your questions: the classes start at ten in the morning and finish at one, from Sunday to Thursday. The course lasts four weeks and costs three thousand pounds, including all the books. And yes, every student receives a certificate at the end. We received the attachment you sent, so you don't need to bring your old certificate. Please reply to our email to confirm your place. Thank you!",
      questions: [
        { question: "Why is Salma calling?", options: ["to cancel the course", "to answer Karim's email", "to ask Karim for money", "to offer Karim a job"], correct: 1 },
        { question: "What time do the classes start?", options: ["at nine", "at one", "at ten", "at eleven"], correct: 2 },
        { question: "How much does the course cost?", options: ["3,000 pounds, including the books", "3,000 pounds, without the books", "300 pounds", "1,000 pounds a week"], correct: 0 },
        { question: "What does Karim NOT need to bring?", options: ["his books", "his passport", "any money", "his old certificate"], correct: 3 },
        { question: "What should Karim do to confirm his place?", options: ["call back", "visit the academy", "reply to the email", "send a letter"], correct: 2 },
      ],
    },
    discussionQuestions: [
      { question: "When do you write emails instead of sending text messages? Why?", modelAnswer: "I write emails when I contact a teacher, a company or a manager. Emails are more formal, and it's easier to attach documents to them.", emoji: "📧" },
      { question: "What makes an email easy and pleasant to read?", modelAnswer: "A clear subject line and short paragraphs make an email easy to read. It's also important to be polite and to get to the point quickly.", emoji: "✍️" },
      { question: "What is the most useful thing you have learnt in this B1 course?", modelAnswer: "The most useful thing I've learnt is reported speech, because I use it every day when I tell my family what people said. Phrasal verbs were difficult, but I'm getting better.", emoji: "🏆" },
    ],
    writingPrompt:
      "Write two emails of about 100 words each: an informal email to a friend telling your news, and a semi-formal email to a language school asking three polite questions about a course.",
    speakingPrompt:
      "Explain to a partner the main differences between an informal and a semi-formal email, then read one of your emails aloud and ask for feedback.",
  },
};

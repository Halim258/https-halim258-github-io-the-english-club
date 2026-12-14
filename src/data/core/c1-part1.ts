import type { LessonData } from "../lessons";

export const c1Part1: Record<string, LessonData> = {
  "c1-1": {
    levelId: "c1",
    levelLabel: "C1 Advanced",
    lessonNumber: 1,
    title: "What I need is…",
    description:
      "Use cleft sentences (It is… that…, What… is…, All… is…) to highlight the most important information when you speak and write.",
    vocabulary: [
      { word: "priority", meaning: "something that is more important than other things and must be dealt with first", example: "Getting the new website online is our top priority this month.", emoji: "🥇", arabic: "أولوية" },
      { word: "emphasise", meaning: "to show that something is especially important", example: "The manager emphasised that every complaint must be answered within a day.", emoji: "❗", arabic: "يؤكّد على" },
      { word: "bottleneck", meaning: "a point where a process slows down because too much has to pass through it", example: "The real bottleneck in the office is the single printer everyone has to share.", emoji: "🍾", arabic: "عنق الزجاجة / نقطة اختناق" },
      { word: "underlying", meaning: "real but not immediately obvious; lying beneath the surface", example: "Late deliveries were only a symptom; the underlying problem was poor planning.", emoji: "🧊", arabic: "كامن / جوهري" },
      { word: "clarify", meaning: "to make something clearer or easier to understand", example: "Could you clarify what you mean by a flexible deadline?", emoji: "🔍", arabic: "يوضّح" },
      { word: "get to the root of", meaning: "to find the basic cause of a problem", example: "We need to get to the root of these delays before the summer season.", emoji: "🌱", arabic: "يصل إلى جذور (المشكلة)" },
      { word: "overlook", meaning: "to fail to notice or consider something", example: "It is easy to overlook small details when you are under pressure.", emoji: "🙈", arabic: "يغفل عن / يتجاهل" },
      { word: "pinpoint", meaning: "to find or describe something exactly", example: "The engineer finally pinpointed the cause of the power cuts.", emoji: "📍", arabic: "يحدّد بدقّة" },
      { word: "crucial", meaning: "extremely important because other things depend on it", example: "Good communication is crucial when a team works remotely.", emoji: "🔑", arabic: "حاسم / بالغ الأهمية" },
      { word: "frustration", meaning: "the feeling of being annoyed because you cannot change or achieve something", example: "Her frustration grew as the meeting went round in circles.", emoji: "😤", arabic: "إحباط" },
      { word: "shift the focus", meaning: "to move attention from one thing to another", example: "Let's shift the focus from who made the mistake to how we fix it.", emoji: "🔦", arabic: "يحوّل التركيز" },
      { word: "streamline", meaning: "to make a system simpler and more efficient", example: "The school streamlined its registration process, so parents now finish it online in minutes.", emoji: "⚙️", arabic: "يبسّط ويرفع الكفاءة" },
    ],
    dialogue: [
      { speaker: "Karim", text: "Salma, have you got a minute? It's the new booking system I wanted to talk to you about." },
      { speaker: "Salma", text: "Sure. Is it the software that's causing problems again?" },
      { speaker: "Karim", text: "Actually, no. What worries me isn't the software at all. It's the way we're using it." },
      { speaker: "Salma", text: "What do you mean? Everyone was trained last month." },
      { speaker: "Karim", text: "They were, but what happens in practice is that half the team still writes bookings on paper first." },
      { speaker: "Salma", text: "Ah. So it's the double work that's slowing everything down. That's the real bottleneck." },
      { speaker: "Karim", text: "Exactly. All I'm asking for is one week where everybody uses the system directly." },
      { speaker: "Salma", text: "I'm with you, but I think we need to get to the root of it first. Why do they still use paper?" },
      { speaker: "Karim", text: "Mariam told me it's the internet connection they don't trust. When it drops, they lose everything." },
      { speaker: "Salma", text: "Then what we should do is fix the connection before we blame the staff." },
      { speaker: "Karim", text: "Fair point. The thing that frustrates me is that nobody mentioned it in the training." },
      { speaker: "Salma", text: "Maybe they didn't feel comfortable. What would really help is a short meeting where people can speak openly." },
      { speaker: "Karim", text: "Good idea. It was you who suggested the system in the first place, so would you lead it?" },
      { speaker: "Salma", text: "Happily. Let's shift the focus from complaints to solutions." },
    ],
    grammar: {
      title: "Cleft sentences: It-clefts, wh-clefts and all-clefts",
      explanation:
        "A cleft sentence splits one idea into two clauses so that one part receives special emphasis. It-clefts use It + be + the emphasised part + that/who + the rest: 'It was Omar who called' (not Ahmed). Wh-clefts use What + clause + be + the emphasised part: 'What I need is a break.' When the focus is an action, use do in the wh-clause and a bare or to-infinitive after be: 'What she did was (to) resign.' All-clefts mean 'the only thing': 'All I want is some peace.' You can also use The thing (that)…, The reason (why)…, The place where… . The verb be is usually singular after a what-clause, and it must agree in tense with the context. A common mistake is adding an extra pronoun: say 'What I need is time', not 'What I need it is time'. Another is forgetting 'that' or 'who' in it-clefts.",
      examples: [
        { sentence: "It was Nour who found the mistake, not the manager.", note: "It-cleft: emphasises the person (Nour)." },
        { sentence: "It's the noise that I can't stand, not the heat.", note: "It-cleft contrasting two things." },
        { sentence: "What we need is a clearer plan.", note: "Wh-cleft: the new, important information comes at the end." },
        { sentence: "What he did was (to) call every customer personally.", note: "Wh-cleft focusing on an action: what + do … + be + infinitive." },
        { sentence: "All I asked for was a little more time.", note: "All-cleft: means 'the only thing I asked for'." },
        { sentence: "The reason why I came early is that I wanted a good seat.", note: "The reason why … is that … is a common cleft pattern." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "According to Karim, what is the main problem?", options: ["The software is too old.", "The staff use paper before the system.", "The training was too short.", "Customers do not like the system."], correct: 1 },
      { question: "Why do some staff still write bookings on paper?", options: ["They prefer handwriting.", "The manager told them to.", "They don't trust the internet connection.", "The system is too expensive."], correct: 2 },
      { question: "What does Salma suggest doing first?", options: ["Fixing the connection", "Buying new software", "Giving the staff a warning", "Cancelling the training"], correct: 0 },
      { question: "Which sentence from the dialogue is an all-cleft?", options: ["It's the way we're using it.", "That's the real bottleneck.", "Happily.", "All I'm asking for is one week where everybody uses the system directly."], correct: 3 },
    ],
    grammarExercises: [
      { question: "Choose the correct cleft sentence: 'Laila broke the window.' (emphasise Laila)", options: ["It was Laila broke the window.", "It was Laila who broke the window.", "Who broke the window was it Laila.", "It Laila was who broke the window."], correct: 1 },
      { question: "What I really need ___ a long holiday.", options: ["are", "it is", "is", "be"], correct: 2 },
      { question: "What she did ___ the whole report again.", options: ["was rewrite", "was rewrote", "did rewrite", "is rewritten"], correct: 0 },
      { question: "___ I want is a quiet evening at home.", options: ["That", "It", "Which", "All"], correct: 3 },
      { question: "It was in Aswan ___ we first saw the Nile at sunset.", options: ["that", "what", "which it", "where it"], correct: 0 },
      { question: "Which sentence is correct?", options: ["What I don't understand it is the price.", "What I don't understand is the price.", "That I don't understand is the price.", "What I don't understand are the price."], correct: 1 },
    ],
    examQuestions: [
      { question: "The ___ cause of the problem was a lack of trust, not the technology.", options: ["underlying", "crucial", "streamlined", "frustrated"], correct: 0 },
      { question: "We spent hours trying to ___ exactly where the leak was coming from.", options: ["overlook", "pinpoint", "emphasise", "clarify"], correct: 1 },
      { question: "It was the price ___ made me change my mind.", options: ["what", "who", "that", "it"], correct: 2 },
      { question: "The single checkout desk is a real ___; queues form every evening.", options: ["priority", "frustration", "focus", "bottleneck"], correct: 3 },
      { question: "What they should do ___ hire two more teachers.", options: ["is", "are", "it is", "that is"], correct: 0 },
      { question: "Choose the best wh-cleft for: 'I love the sea air in Alexandria.'", options: ["What I love about Alexandria it is the sea air.", "It is Alexandria what I love the sea air.", "What I love about Alexandria is the sea air.", "All I love the sea air in Alexandria."], correct: 2 },
      { question: "Please ___ your question; I'm not sure what you mean.", options: ["overlook", "clarify", "streamline", "shift"], correct: 1 },
      { question: "The reason ___ I left early is that I had an exam the next morning.", options: ["what", "because", "which it", "why"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "Which word means 'to fail to notice something'?", options: ["pinpoint", "overlook", "emphasise", "prioritise"], correct: 1 },
      { question: "It wasn't me ___ left the door open!", options: ["who", "what", "which", "whom it"], correct: 0 },
      { question: "All he wanted ___ to be left alone.", options: ["were", "it was", "did", "was"], correct: 3 },
      { question: "If you 'streamline' a process, you…", options: ["make it slower and safer", "stop it completely", "make it simpler and more efficient", "explain it to someone"], correct: 2 },
    ],
    reading: {
      title: "What the Café Really Needed",
      text:
        "When Nour Hassan opened her café on the Corniche in Alexandria, she believed that good coffee would be enough. For the first year, it was. Students from the nearby university filled the tables every afternoon, and families came on Friday evenings to watch the sea. Then, slowly, the tables began to empty.\n\n" +
        "Her first reaction was to blame the prices. What she did was cut the cost of every drink by ten per cent and print new menus. Nothing changed. Next, she blamed the competition, since a large chain had opened two streets away. It was her younger brother, Youssef, who finally suggested something different. \"Stop guessing,\" he told her. \"What you need is information, not another discount.\"\n\n" +
        "So for two weeks, Youssef sat in a corner with his laptop and simply watched. He noted how long people waited to order, which tables stayed empty and when customers left. What he discovered surprised them both. It wasn't the prices that were driving people away, and it wasn't the chain down the road either. The real problem was noise. Nour had installed a powerful new coffee machine and a speaker system that played loud music all day. The students who had once spent hours studying there could no longer concentrate, and the families could hardly hear each other talk.\n\n" +
        "\"All they wanted was a quiet place to sit,\" Youssef said, showing her his notes. \"The thing that made this café special was the calm. You replaced it without noticing.\" Nour was silent for a long time. What hurt most was not the lost money but the fact that she had overlooked something so obvious. She had been so busy watching the accounts that she had stopped watching her customers.\n\n" +
        "The changes she made were simple. She moved the coffee machine behind a glass screen, turned the music down to a gentle background level and created a study corner with soft lighting and power sockets. She also put a small notebook on the counter where customers could write suggestions. Within a month, the students were back, and many of them brought friends. Some of the suggestions in the notebook, such as a cheaper student breakfast of ful and fresh bread, became permanent features of the menu.\n\n" +
        "Today, when other small business owners in the neighbourhood ask Nour for advice, her answer is always the same. \"What matters is not what you think your customers want. It's what they actually experience when they walk through the door.\" Then she usually adds, with a smile, that it was her brother, not an expensive consultant, who taught her that lesson.",
      questions: [
        { question: "What was Nour's first explanation for losing customers?", options: ["The noise", "The prices", "The new menu", "The weather"], correct: 1 },
        { question: "Who suggested collecting information instead of guessing?", options: ["A consultant", "A regular customer", "Her brother Youssef", "A university student"], correct: 2 },
        { question: "What did Youssef do for two weeks?", options: ["He observed customers and took notes.", "He worked behind the counter.", "He visited the rival chain.", "He interviewed other café owners."], correct: 0 },
        { question: "What was the real reason customers were leaving?", options: ["The chain was cheaper.", "The coffee was worse.", "The café was too small.", "The café had become too noisy."], correct: 3 },
        { question: "In paragraph 4, 'overlooked' is closest in meaning to…", options: ["looked down on", "failed to notice", "watched carefully", "repaired"], correct: 1 },
        { question: "Which sentence from the text is an it-cleft?", options: ["What you need is information.", "All they wanted was a quiet place to sit.", "The changes she made were simple.", "It wasn't the prices that were driving people away."], correct: 3 },
        { question: "Why did Nour put a notebook on the counter?", options: ["To collect customers' suggestions", "To record daily sales", "To let students do homework", "To write the new prices"], correct: 0 },
        { question: "What can we infer about Nour from paragraph 4?", options: ["She was angry with her brother.", "She felt she should have noticed the problem herself.", "She wanted to sell the café.", "She did not believe Youssef's notes."], correct: 1 },
        { question: "What is the main purpose of the story?", options: ["To advertise a café on the Corniche", "To compare two coffee machines", "To show the value of understanding customers' real experience", "To explain how to lower prices"], correct: 2 },
        { question: "The tone of the final paragraph is best described as…", options: ["bitter", "confused", "anxious", "wise and good-humoured"], correct: 3 },
      ],
    },
    listening: {
      transcript:
        "Good morning, everyone, and thanks for coming in early. I know many of you think this meeting is about the new timetable, but it isn't. What I want to talk about is communication. Last term, it wasn't the workload that caused most of the stress in this department; it was the constant last-minute changes that nobody heard about. So, from next week, all changes will go on one shared calendar, and the thing I'm asking you to do is check it every morning before your first class. That's all I'm asking. If something is unclear, it's Hassan you should speak to, because he's managing the calendar. Any questions?",
      questions: [
        { question: "What is the meeting mainly about?", options: ["The new timetable", "Communication", "Salaries", "A school trip"], correct: 1 },
        { question: "According to the speaker, what caused most of the stress last term?", options: ["The heavy workload", "Difficult students", "Last-minute changes that people didn't hear about", "Long meetings"], correct: 2 },
        { question: "What does the speaker ask staff to do?", options: ["Check the shared calendar every morning", "Arrive early every day", "Write weekly reports", "Teach extra classes"], correct: 0 },
        { question: "Who should staff contact if something is unclear?", options: ["The speaker", "The head teacher", "The students", "Hassan"], correct: 3 },
        { question: "Which phrase is a cleft sentence used for emphasis?", options: ["Thanks for coming in early.", "What I want to talk about is communication.", "Any questions?", "From next week, all changes will go on one calendar."], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "What is the one thing that would make your study or work life easier right now?", modelAnswer: "What I really need is a quieter place to study. It's not the amount of work that tires me; it's the constant noise at home.", emoji: "📚" },
      { question: "Think of a problem you solved. What was the real cause, and how did you find it?", modelAnswer: "Our team kept missing deadlines, and what we discovered was that nobody owned the final check. It was a simple role change that fixed it.", emoji: "🧩" },
      { question: "Why do people often blame the wrong thing when something goes wrong?", modelAnswer: "I think it's the obvious causes that attract our attention first. What we tend to forget is that the underlying problem is usually hidden and takes patience to find.", emoji: "🤔" },
    ],
    writingPrompt:
      "Write a short email (150–180 words) to a manager or teacher explaining a problem at your workplace or school. Use at least four cleft sentences to emphasise the real cause and what you need.",
    speakingPrompt:
      "Talk for two minutes about something you would like to change in your city. Use cleft sentences such as 'What Alexandria needs is…' and 'It's the… that…' to emphasise your main points.",
  },
  "c1-2": {
    levelId: "c1",
    levelLabel: "C1 Advanced",
    lessonNumber: 2,
    title: "Never have I seen…",
    description:
      "Use negative and restrictive adverbials with inversion (Never have I…, Hardly had… when…, Not only… but…) to describe remarkable experiences with emphasis and style.",
    vocabulary: [
      { word: "breathtaking", meaning: "extremely beautiful or surprising, so that you almost stop breathing", example: "The view of the desert from the top of the dune was breathtaking.", emoji: "🏜️", arabic: "يحبس الأنفاس / خلّاب" },
      { word: "unprecedented", meaning: "never having happened or existed before", example: "The festival attracted an unprecedented number of visitors this year.", emoji: "📈", arabic: "غير مسبوق" },
      { word: "spectacle", meaning: "an unusual or impressive event or sight", example: "The sunrise over the temple was a spectacle nobody will forget.", emoji: "🎆", arabic: "مشهد مبهر" },
      { word: "awe-inspiring", meaning: "making you feel great respect and wonder", example: "Standing beside the giant statues was an awe-inspiring experience.", emoji: "🗿", arabic: "مهيب / يبعث على الرهبة والإعجاب" },
      { word: "witness", meaning: "to see something happen, especially something important", example: "Thousands of people gathered to witness the event.", emoji: "👀", arabic: "يشهد / يرى بعينه" },
      { word: "vivid", meaning: "very clear and detailed in your mind; bright and strong", example: "I still have a vivid memory of my first trip to Aswan.", emoji: "🌈", arabic: "حيّ / واضح وزاهٍ" },
      { word: "overwhelmed", meaning: "feeling such strong emotion that you cannot think clearly", example: "She was so overwhelmed by the beauty of the place that she started to cry.", emoji: "🥹", arabic: "غارق في المشاعر / مغمور" },
      { word: "once-in-a-lifetime", meaning: "very special and unlikely to happen again", example: "Watching the sun festival at Abu Simbel was a once-in-a-lifetime opportunity.", emoji: "🌟", arabic: "فرصة العمر / لا تتكرر" },
      { word: "marvel at", meaning: "to look at something with great surprise and admiration", example: "Tourists marvel at how the ancient builders moved such huge stones.", emoji: "😲", arabic: "يتعجّب من / ينبهر بـ" },
      { word: "stunned", meaning: "so surprised or impressed that you cannot speak or react", example: "We were stunned into silence when the light reached the inner hall.", emoji: "😶", arabic: "مذهول" },
      { word: "magnificent", meaning: "very beautiful, impressive and grand", example: "The temple's magnificent entrance is carved directly into the mountain.", emoji: "🏛️", arabic: "رائع / فخم" },
      { word: "linger", meaning: "to stay somewhere longer than necessary because you do not want to leave", example: "Many visitors lingered by the lake long after the ceremony had ended.", emoji: "⏳", arabic: "يتلكّأ / يبقى طويلًا" },
    ],
    dialogue: [
      { speaker: "Farida", text: "Hassan! You're back from Aswan. How was the trip?" },
      { speaker: "Hassan", text: "Honestly, Farida, never have I seen anything like it. We went to Abu Simbel for the sun festival." },
      { speaker: "Farida", text: "The one where the sunlight reaches the statues inside the temple?" },
      { speaker: "Hassan", text: "Exactly. Hardly had we found a place in the queue when the crowd started moving. It was four in the morning!" },
      { speaker: "Farida", text: "Four? Not only would I have been exhausted, but I'd have been grumpy too." },
      { speaker: "Hassan", text: "I was both at first. But no sooner had the first rays touched the statues than everybody went completely silent." },
      { speaker: "Farida", text: "That sounds awe-inspiring. Was it as magnificent as the photos?" },
      { speaker: "Hassan", text: "Better. Only when you're standing there do you understand how precise the ancient builders were." },
      { speaker: "Farida", text: "Little did I know you were such a history lover!" },
      { speaker: "Hassan", text: "Neither did I. Rarely do I get emotional on trips, but I was genuinely overwhelmed." },
      { speaker: "Farida", text: "Would you go again?" },
      { speaker: "Hassan", text: "Definitely. But on no account will I travel by night bus again. I didn't sleep at all." },
      { speaker: "Farida", text: "Then next time, take the train and invite me. Under no circumstances am I missing it twice!" },
    ],
    grammar: {
      title: "Inversion after negative and restrictive adverbials",
      explanation:
        "In formal or dramatic English, we can put a negative or restrictive expression at the start of a sentence for emphasis. When we do, the subject and auxiliary change places, as in a question: 'Never have I seen such a crowd.' Common starters are never, rarely, seldom, little, hardly… when, scarcely… when, no sooner… than, not only… but (also), only when/after/then, not until, under no circumstances and on no account. If there is no auxiliary, add do/does/did: 'Rarely does he complain.' With 'only when' and 'not until', the inversion happens in the second clause: 'Only when I arrived did I realise.' Note the pairs: hardly/scarcely go with when, but no sooner goes with than. A common mistake is forgetting to invert ('Never I have seen…') or inverting both clauses.",
      examples: [
        { sentence: "Never have I felt so small as I did beside those statues.", note: "Never + present perfect: have + subject + past participle." },
        { sentence: "Hardly had we arrived when the gates opened.", note: "Hardly … when, usually with the past perfect." },
        { sentence: "No sooner had the sun risen than the crowd fell silent.", note: "No sooner … than (not 'when')." },
        { sentence: "Not only is the temple beautiful, but it is also scientifically precise.", note: "Inversion only in the 'not only' clause." },
        { sentence: "Only when the light touched the statues did we understand the design.", note: "Inversion in the main clause, after the 'only when' clause." },
        { sentence: "Under no circumstances should visitors touch the carvings.", note: "Strong prohibition, common on formal signs and notices." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "Where did Hassan go?", options: ["Luxor", "Siwa", "Abu Simbel", "Sharm El Sheikh"], correct: 2 },
      { question: "What time did the crowd start moving?", options: ["At four in the morning", "At midnight", "At sunset", "At six in the morning"], correct: 0 },
      { question: "What did Hassan dislike about the trip?", options: ["The crowd", "The night bus", "The hotel", "The food"], correct: 1 },
      { question: "What does Farida mean by 'Under no circumstances am I missing it twice'?", options: ["She is not interested in going.", "She has already been twice.", "She might go if she has time.", "She is determined to go next time."], correct: 3 },
    ],
    grammarExercises: [
      { question: "Never ___ such a beautiful sunrise.", options: ["I have seen", "have I seen", "I saw", "seen I have"], correct: 1 },
      { question: "No sooner had we sat down ___ the lights went out.", options: ["when", "then", "than", "that"], correct: 2 },
      { question: "Rarely ___ late for a meeting.", options: ["does Omar arrive", "Omar arrives", "Omar does arrive", "arrives Omar"], correct: 0 },
      { question: "Only after the guide explained the carvings ___ their meaning.", options: ["we understood", "understood we", "we did understand", "did we understand"], correct: 3 },
      { question: "Choose the correct sentence.", options: ["Hardly we had left when it rained.", "Hardly had we left when it started to rain.", "Hardly had we left than it started to rain.", "Hardly we left when it started to rain."], correct: 1 },
      { question: "Not only ___ the exam, but she also got the highest mark.", options: ["she passed", "passed she", "did she pass", "she did pass"], correct: 2 },
    ],
    examQuestions: [
      { question: "The museum received an ___ number of visitors: more than ever before.", options: ["unprecedented", "overwhelmed", "awe-inspiring", "vivid"], correct: 0 },
      { question: "Little ___ that the trip would change her life.", options: ["she knew", "did she know", "knew she", "she did know"], correct: 1 },
      { question: "I still have a very ___ memory of my grandfather's house in Tanta.", options: ["stunned", "magnificent", "vivid", "lingering"], correct: 2 },
      { question: "On no account ___ the doors before the train stops.", options: ["you should open", "open you should", "you open", "should you open"], correct: 3 },
      { question: "We were so ___ by the news that nobody said a word.", options: ["breathtaking", "stunned", "unprecedented", "magnificent"], correct: 1 },
      { question: "Seldom ___ such generosity from strangers.", options: ["have I experienced", "I have experienced", "I experienced", "experienced I"], correct: 0 },
      { question: "After the concert, people ___ in the square, not wanting the night to end.", options: ["marvelled", "witnessed", "lingered", "overwhelmed"], correct: 2 },
      { question: "Not until I got home ___ that I had lost my wallet.", options: ["I realised", "realised I", "I did realise", "did I realise"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "'Once-in-a-lifetime' describes something that…", options: ["happens every year", "is unlikely to happen again", "lasts a whole life", "is boring"], correct: 1 },
      { question: "Scarcely had the film started ___ the power went off.", options: ["than", "that", "when", "then"], correct: 2 },
      { question: "Only then ___ how much she had helped us.", options: ["did I realise", "I realised", "I did realise", "realised I"], correct: 0 },
      { question: "Which sentence does NOT need inversion?", options: ["Never … I been so tired.", "Rarely … he visit us.", "Under no circumstances … you leave.", "I have never been so tired."], correct: 3 },
    ],
    reading: {
      title: "The Morning the Sun Came Inside",
      text:
        "Twice a year, on or around the twenty-second of February and the twenty-second of October, something remarkable happens deep inside a mountain in the far south of Egypt. For a few minutes after sunrise, a beam of light travels more than sixty metres through the entrance of the Great Temple of Abu Simbel and falls on the statues seated in its innermost room. Last February, Mariam Adel, a teacher from Alexandria, decided that she had waited long enough to see it for herself.\n\n" +
        "\"Never had I travelled so far for something that lasts only twenty minutes,\" she admits. Her journey began with an overnight train to Aswan, followed by a bus ride across the desert in complete darkness. Hardly had the bus reached the temple car park when she realised how many others had made the same decision. Thousands of people, Egyptians and foreigners, young and old, were already waiting in a long, quiet line that stretched towards the lake.\n\n" +
        "The atmosphere, she says, was unlike anything she had expected. Not only were people patient, but they were also unusually kind, sharing tea, dates and blankets against the cold desert air. Children slept on their parents' shoulders. An elderly man from Nubia told stories about the festival in his childhood, long before the temple was moved to save it from the rising waters of Lake Nasser in the 1960s. Only when he explained the story of that rescue did Mariam fully appreciate the achievement. Engineers had cut the entire temple into huge blocks and rebuilt it on higher ground, yet the ancient alignment with the sun had been very nearly preserved.\n\n" +
        "Then the moment came. No sooner had the first light appeared over the horizon than the crowd fell silent. Inside, visitors moved slowly past the walls, which are covered with carvings of battles and offerings, towards the sanctuary at the back. There, four seated figures waited in the dark. As the beam reached them, three of the statues were lit, while the fourth, a god associated with darkness, remained largely in shadow. \"Seldom have I felt so overwhelmed,\" Mariam says. \"You suddenly understand that people more than three thousand years ago planned this with incredible precision.\"\n\n" +
        "Of course, the experience is not perfect. The crowds can be intense, and on no account should visitors expect to stand inside for more than a few seconds. Guards keep the line moving, and photography inside is strictly controlled. Some travellers complain that the magic disappears in the rush. Mariam disagrees. \"Rarely does something so old still feel alive,\" she says. \"Those few seconds were worth every hour on that bus.\"\n\n" +
        "Asked whether she would recommend the trip, she does not hesitate. Under no circumstances, she insists, should anyone who loves history miss it. Little did she know, when she booked her ticket, that she would come home planning to return in October.",
      questions: [
        { question: "How often does the sun festival at Abu Simbel take place?", options: ["Once a year", "Twice a year", "Every month", "Every three years"], correct: 1 },
        { question: "How did Mariam get to Aswan?", options: ["By plane", "By car", "By overnight train", "By boat on the Nile"], correct: 2 },
        { question: "What surprised Mariam when the bus arrived?", options: ["The large number of people already waiting", "The temple was closed", "It was raining", "There were no other visitors"], correct: 0 },
        { question: "Why was the temple moved in the 1960s?", options: ["To make it easier for tourists to visit", "Because of an earthquake", "To protect it from thieves", "To save it from the rising waters of a lake"], correct: 3 },
        { question: "What happens to the fourth statue during the event?", options: ["It is lit most brightly.", "It mostly stays in shadow.", "It is covered for the ceremony.", "It is removed."], correct: 1 },
        { question: "In paragraph 3, 'appreciate' is closest in meaning to…", options: ["thank someone for", "increase in value", "fully understand the importance of", "feel worried about"], correct: 2 },
        { question: "Which sentence from the text uses inversion for emphasis?", options: ["Then the moment came.", "Children slept on their parents' shoulders.", "Mariam disagrees.", "Seldom have I felt so overwhelmed."], correct: 3 },
        { question: "What criticism of the event does the writer mention?", options: ["The rush can spoil the magic for some people.", "Tickets are too expensive.", "The statues are damaged.", "The guides are unfriendly."], correct: 0 },
        { question: "What can we infer from the last sentence?", options: ["Mariam regretted the trip.", "The trip made Mariam want to go back.", "Mariam had planned two trips from the start.", "The October festival is cancelled."], correct: 1 },
        { question: "What is the writer's overall attitude to the festival?", options: ["Critical and sarcastic", "Neutral and uninterested", "Enthusiastic but balanced", "Fearful and negative"], correct: 2 },
      ],
    },
    listening: {
      transcript:
        "Good evening and welcome aboard the Nile cruise to Aswan. Before we begin, a few important points. Under no circumstances should passengers swim from the boat, however calm the water looks. Not only is the current stronger than it appears, but there are also other boats nearby. Tomorrow morning we will stop at Kom Ombo. Only when you hear the announcement should you go down to the exit, please, as the gangway takes time to prepare. And finally, rarely do we get such clear skies in this season, so do join us on the top deck at nine tonight for some stargazing. Enjoy your evening.",
      questions: [
        { question: "Where is this announcement being made?", options: ["On a train", "On a Nile cruise boat", "At an airport", "In a hotel lobby"], correct: 1 },
        { question: "What are passengers told never to do?", options: ["Swim from the boat", "Go to the top deck", "Take photographs", "Leave their cabins at night"], correct: 0 },
        { question: "Why is swimming dangerous?", options: ["The water is cold.", "There are crocodiles.", "The current is strong and there are other boats.", "The river is very deep."], correct: 2 },
        { question: "When should passengers go to the exit at Kom Ombo?", options: ["At nine o'clock", "Immediately after breakfast", "Whenever they are ready", "Only after they hear the announcement"], correct: 3 },
        { question: "What is planned for nine o'clock tonight?", options: ["Dinner", "A safety talk", "Stargazing on the top deck", "A visit to Kom Ombo"], correct: 2 },
      ],
    },
    discussionQuestions: [
      { question: "Describe the most impressive place you have ever visited in Egypt or abroad.", modelAnswer: "Never have I been as impressed as I was in the White Desert. Not only were the rock shapes unbelievable, but the night sky was full of stars.", emoji: "🌌" },
      { question: "Are famous tourist sites still worth visiting when they are crowded?", modelAnswer: "I think so, although rarely do you get the peaceful experience you see in photos. Going early or out of season helps a lot.", emoji: "🧳" },
      { question: "Why do ancient monuments still move people so much today?", modelAnswer: "Only when we stand in front of them do we realise how much effort and knowledge they required. They connect us to people who lived thousands of years ago.", emoji: "🏺" },
    ],
    writingPrompt:
      "Write a travel blog post (180–220 words) about an unforgettable trip or event you witnessed. Use at least five different inversion structures, such as 'Never had I…', 'No sooner… than…' and 'Not only… but also…'.",
    speakingPrompt:
      "Tell a partner about a surprising or emotional moment in your life for two minutes. Use at least three inversions, for example 'Little did I know…' and 'Only then did I realise…', to make your story dramatic.",
  },
  "c1-3": {
    levelId: "c1",
    levelLabel: "C1 Advanced",
    lessonNumber: 3,
    title: "Supposing, provided that, otherwise",
    description:
      "Express conditions precisely with alternatives to if, such as provided that, as long as, unless, on condition that, supposing, in case, but for and otherwise, especially when discussing agreements and plans.",
    vocabulary: [
      { word: "tenant", meaning: "a person who pays rent to live in or use a property", example: "The tenant asked the owner to repair the broken water heater.", emoji: "🔑", arabic: "مستأجر" },
      { word: "landlord", meaning: "a person who owns a property and rents it to others", example: "Our landlord agreed to paint the flat before we moved in.", emoji: "🏠", arabic: "المالك / صاحب العقار" },
      { word: "deposit", meaning: "money paid at the start that is returned later if there are no problems", example: "We paid a deposit of two months' rent when we signed the contract.", emoji: "💰", arabic: "تأمين / عربون" },
      { word: "lease", meaning: "a legal agreement to rent a property for a fixed period", example: "The lease runs for one year and can be renewed in September.", emoji: "📄", arabic: "عقد إيجار" },
      { word: "clause", meaning: "a particular section of a legal document", example: "There is a clause in the contract about pets.", emoji: "📑", arabic: "بند" },
      { word: "binding", meaning: "that must be obeyed because it is legally or officially agreed", example: "Once both sides sign, the agreement is legally binding.", emoji: "⛓️", arabic: "مُلزِم" },
      { word: "terms", meaning: "the conditions that are part of an agreement", example: "Please read the terms carefully before you sign anything.", emoji: "📋", arabic: "شروط" },
      { word: "notice period", meaning: "the time you must give before ending an agreement", example: "The contract has a notice period of one month.", emoji: "🗓️", arabic: "مدة الإخطار المسبق" },
      { word: "breach", meaning: "an action that breaks a rule, law or agreement", example: "Subletting the flat without permission would be a breach of contract.", emoji: "⚠️", arabic: "إخلال / خرق" },
      { word: "renewal", meaning: "the act of making an agreement continue for a further period", example: "The rent will rise by ten per cent on renewal.", emoji: "🔄", arabic: "تجديد" },
      { word: "contingency plan", meaning: "a plan for what to do if something goes wrong", example: "We need a contingency plan in case the movers cancel.", emoji: "🛟", arabic: "خطة طوارئ / خطة بديلة" },
      { word: "stipulate", meaning: "to state clearly that something must be done, especially in an agreement", example: "The contract stipulates that rent must be paid by the fifth of each month.", emoji: "✍️", arabic: "ينصّ على / يشترط" },
    ],
    dialogue: [
      { speaker: "Ahmed", text: "So, Mr Hassan, I'm interested in the flat, provided the rent stays the same for the first year." },
      { speaker: "Hassan", text: "That's fine, as long as you sign a one-year lease. Otherwise, I'd have to review the price every six months." },
      { speaker: "Ahmed", text: "A year suits me. What about the deposit? Supposing I need to leave early for work, would I lose it?" },
      { speaker: "Hassan", text: "Not necessarily. You'll get it back on condition that you give two months' notice and the flat is in good condition." },
      { speaker: "Ahmed", text: "Two months is quite long. Would you accept one month, assuming I find a new tenant for you?" },
      { speaker: "Hassan", text: "Hmm. Providing the new tenant is reliable, I could agree to that. We'd add it as a clause." },
      { speaker: "Ahmed", text: "Great. And the air conditioner in the bedroom? It looks quite old." },
      { speaker: "Hassan", text: "It works, but I'll leave you a technician's number in case it breaks down in the summer." },
      { speaker: "Ahmed", text: "Thank you. Unless there's anything else in the contract I should know about, I think we can go ahead." },
      { speaker: "Hassan", text: "Only one thing: no changes to the walls without asking me first, even if it's just a few nails." },
      { speaker: "Ahmed", text: "Understood. Suppose I wanted to put up some shelves, would that be acceptable?" },
      { speaker: "Hassan", text: "Of course, as long as you ask me first. Honestly, but for tenants like you, I'd have sold this place years ago!" },
    ],
    grammar: {
      title: "Alternatives to if: provided that, as long as, unless, supposing, in case, otherwise",
      explanation:
        "English has several ways to express a condition more precisely than if. Provided (that), providing (that), as long as and on condition that mean 'only if' and stress that the condition is necessary; on condition that is the most formal. Unless means 'except if' and already contains a negative idea, so say 'unless you hurry', not 'unless you don't hurry'. Supposing, suppose and what if introduce imagined situations and often begin questions. In case is different: it means 'as a precaution', not 'if' ('Take a coat in case it rains'). Otherwise means 'if not' and usually starts a new clause. But for + noun means 'if it were not for' ('But for your help, I would have failed'). Like if, these words take a present tense for future meaning, not will: 'as long as you call', not 'as long as you will call'.",
      examples: [
        { sentence: "You can borrow my car provided that you return it by six.", note: "provided (that) = only if; present tense for a future condition." },
        { sentence: "I'll lend you the money as long as you pay me back next month.", note: "as long as = only if; very common in speech." },
        { sentence: "We won't sign the lease unless the landlord fixes the roof.", note: "unless = except if (no extra negative)." },
        { sentence: "Supposing the flight is cancelled, what will we do?", note: "supposing introduces an imagined possibility." },
        { sentence: "Keep the receipt in case the heater stops working.", note: "in case = as a precaution, not the same as if." },
        { sentence: "Leave now; otherwise, you'll miss the last train.", note: "otherwise = if you don't." },
        { sentence: "But for the doctor's quick reaction, the situation could have been much worse.", note: "but for + noun = if it had not been for." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "On what condition will the rent stay the same?", options: ["Ahmed pays a bigger deposit.", "Ahmed signs a one-year lease.", "Ahmed finds a roommate.", "Ahmed pays in cash."], correct: 1 },
      { question: "What will Hassan accept instead of two months' notice?", options: ["One month, if Ahmed finds a reliable new tenant", "Three months' rent in advance", "Losing half the deposit", "Nothing; two months is final"], correct: 0 },
      { question: "Why will Hassan leave a technician's number?", options: ["Because the flat needs painting", "Because Ahmed asked to change the walls", "As a precaution in case the air conditioner breaks", "Because the technician is his friend"], correct: 2 },
      { question: "What does Hassan mean by 'but for tenants like you, I'd have sold this place years ago'?", options: ["He wants to sell the flat soon.", "Ahmed is a difficult tenant.", "He has never had tenants before.", "Good tenants are the reason he has kept the flat."], correct: 3 },
    ],
    grammarExercises: [
      { question: "We'll go to the beach tomorrow ___ it rains.", options: ["unless", "provided", "as long as", "in case of"], correct: 0 },
      { question: "Take some extra cash ___ the card machine isn't working.", options: ["unless", "provided", "in case", "otherwise"], correct: 2 },
      { question: "You can stay out late as long as you ___ me when you get there.", options: ["will text", "would text", "text", "texted"], correct: 2 },
      { question: "___ you lost your passport abroad, what would you do first?", options: ["Unless", "Supposing", "In case", "Otherwise"], correct: 1 },
      { question: "Please book the tickets today; ___, they will all be sold.", options: ["unless", "provided", "in case", "otherwise"], correct: 3 },
      { question: "Which sentence is correct?", options: ["Unless you don't study, you'll fail.", "Unless you study, you'll fail.", "Unless you will study, you'll fail.", "Unless studying, you fail will."], correct: 1 },
    ],
    examQuestions: [
      { question: "The ___ says we must give one month's notice before leaving.", options: ["landlord", "lease", "tenant", "deposit"], correct: 1 },
      { question: "___ your help, I would never have found this flat.", options: ["But for", "Unless", "Provided", "In case"], correct: 0 },
      { question: "Selling the furniture without permission would be a ___ of the agreement.", options: ["renewal", "clause", "notice", "breach"], correct: 3 },
      { question: "I'll accept the job on condition that I ___ from home on Fridays.", options: ["will work", "can work", "would have worked", "working"], correct: 1 },
      { question: "The contract ___ that the tenant pays for electricity and water.", options: ["stipulates", "overlooks", "binds", "renews"], correct: 0 },
      { question: "What's our ___ if the hotel loses our booking?", options: ["lease", "terms", "contingency plan", "breach"], correct: 2 },
      { question: "Write down his number ___ you need to contact him later.", options: ["unless", "otherwise", "provided", "in case"], correct: 3 },
      { question: "Once you sign, the agreement is legally ___.", options: ["binding", "stipulated", "renewed", "breached"], correct: 0 },
    ],
    homeworkQuestions: [
      { question: "A 'tenant' is someone who…", options: ["owns a building", "rents a property from someone", "sells houses", "repairs flats"], correct: 1 },
      { question: "I'll help you move ___ you buy me lunch afterwards!", options: ["unless", "otherwise", "in case", "providing"], correct: 3 },
      { question: "We must leave now, ___ we'll be stuck in traffic on the Corniche.", options: ["otherwise", "unless", "provided", "supposing"], correct: 0 },
      { question: "Which sentence means 'as a precaution'?", options: ["I'll come if you call me.", "I'll come provided you call me.", "I'll take an umbrella in case it rains.", "I'll come unless it rains."], correct: 2 },
    ],
    reading: {
      title: "Read Before You Sign",
      text:
        "When Laila Mostafa moved from Mansoura to Alexandria to start a new job, finding a flat seemed like the easy part. Within a week she had seen a bright two-bedroom apartment in Smouha, met a friendly landlord and agreed on a monthly rent of 9,000 pounds. The landlord handed her a three-page contract and a pen. \"It's standard,\" he said. \"Everyone signs it.\" Laila was about to do the same when she remembered her father's advice: never sign anything unless you have read every line.\n\n" +
        "What she found surprised her. One clause stated that the deposit of two months' rent would be returned \"provided that the property is in its original condition\". That sounded reasonable until she noticed that there was no written record of the flat's original condition. Supposing the landlord later claimed that a scratch on the floor was her fault, how could she prove otherwise? Another clause allowed the owner to raise the rent \"as necessary\" on renewal, without saying by how much.\n\n" +
        "Laila is not unusual. Housing advisers say that many young tenants in Egyptian cities sign leases quickly because they fear losing a good flat to someone else. Yet a few simple steps can prevent serious disputes later. The first is to photograph every room on the day you move in, and to send the photos to the landlord so that both sides have a dated record. The second is to ask for vague words to be replaced with clear numbers. \"As necessary\" can become \"by no more than ten per cent\", as long as both sides agree.\n\n" +
        "It is also worth checking what happens if your plans change. Many contracts stipulate a long notice period, and leaving early without giving notice can count as a breach of contract. Some landlords will accept a shorter period on condition that the tenant helps to find a replacement. Others may agree to return part of the deposit even if the lease ends early. Whatever is agreed, advisers insist that it must be written into the contract; otherwise, it may be impossible to prove later.\n\n" +
        "Laila took the contract home and returned two days later with a list of questions. To her relief, the landlord was not offended. He agreed to add a list of the furniture and its condition, to limit any rent increase to ten per cent, and to accept one month's notice in case her company transferred her to Cairo. \"But for that conversation,\" she says, \"I would have signed something I didn't understand.\"\n\n" +
        "Her advice to other tenants is simple. A good landlord will not mind questions, provided they are asked politely. And if a landlord refuses to explain the terms or pressures you to sign immediately, that tells you something important about what living there might be like.",
      questions: [
        { question: "Why did Laila move to Alexandria?", options: ["To study at university", "To start a new job", "To live with her family", "To open a business"], correct: 1 },
        { question: "What advice had Laila's father given her?", options: ["Always rent near the sea.", "Never pay a deposit.", "Never sign anything without reading every line.", "Always ask a lawyer."], correct: 2 },
        { question: "What was the problem with the deposit clause?", options: ["There was no written record of the flat's original condition.", "The deposit was too high.", "The deposit had to be paid in dollars.", "The clause was missing."], correct: 0 },
        { question: "Why do many young tenants sign leases quickly?", options: ["They don't understand Arabic contracts.", "Landlords give them discounts.", "They are not allowed to ask questions.", "They are afraid someone else will take the flat."], correct: 3 },
        { question: "What do advisers suggest doing on moving-in day?", options: ["Paying the whole year's rent", "Photographing every room and sending the photos to the landlord", "Changing the locks", "Asking the neighbours about the landlord"], correct: 1 },
        { question: "In paragraph 3, 'vague' is closest in meaning to…", options: ["unclear", "illegal", "expensive", "polite"], correct: 0 },
        { question: "In which situation would the landlord accept one month's notice?", options: ["If the rent went up", "If Laila got married", "If Laila's company moved her to Cairo", "If the flat was damaged"], correct: 2 },
        { question: "What does 'But for that conversation' mean in paragraph 5?", options: ["After that conversation", "Because of that conversation", "During that conversation", "If that conversation hadn't happened"], correct: 3 },
        { question: "What does the final paragraph imply?", options: ["Landlords never like questions.", "A landlord's reaction to questions shows what he may be like to deal with.", "Tenants should always sign immediately.", "Laila regrets renting the flat."], correct: 1 },
        { question: "What is the main purpose of the article?", options: ["To advise tenants to check contracts carefully", "To advertise flats in Smouha", "To criticise all landlords", "To compare rents in Mansoura and Alexandria"], correct: 0 },
      ],
    },
    listening: {
      transcript:
        "Hi Youssef, it's Salma from the travel agency, calling about your group trip to Siwa. Good news: the hotel can hold all twelve rooms, provided we pay the deposit by Thursday. Otherwise they'll release them to another group. The price includes breakfast and dinner, as long as you stay at least three nights. One more thing: I'd suggest buying travel insurance in case anyone gets ill, because the nearest big hospital is quite far. And supposing some people can't come at the last minute, the hotel will refund half the room price, on condition that they cancel at least a week before. Call me back when you can. Thanks!",
      questions: [
        { question: "Where is Youssef's group planning to go?", options: ["Aswan", "Siwa", "Dahab", "Luxor"], correct: 1 },
        { question: "What will happen if the deposit isn't paid by Thursday?", options: ["The price will go up.", "The trip will be shorter.", "The hotel will give the rooms to another group.", "The agency will pay it."], correct: 2 },
        { question: "What is the condition for including breakfast and dinner?", options: ["Staying at least three nights", "Booking twelve rooms", "Paying in cash", "Buying insurance"], correct: 0 },
        { question: "Why does Salma recommend travel insurance?", options: ["It is required by law.", "It is very cheap.", "The hotel insists on it.", "The nearest big hospital is far away."], correct: 3 },
        { question: "When can people get half the room price back?", options: ["If they cancel on the day", "If they cancel at least a week before", "If the weather is bad", "Never"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "What conditions would you set before lending a large amount of money to a friend?", modelAnswer: "I'd lend it provided that we agreed on a clear repayment date. Otherwise, the loan could easily damage our friendship.", emoji: "🤝" },
      { question: "Supposing you could work from anywhere in Egypt, where would you choose and why?", modelAnswer: "Supposing I could choose freely, I'd work from Dahab, as long as the internet was reliable. The sea and calm lifestyle would help me focus.", emoji: "🏖️" },
      { question: "Is it better to have a written contract even with family members? Why or why not?", modelAnswer: "I think so, in case misunderstandings happen later. A written agreement protects everyone, unless the amount is very small.", emoji: "📝" },
    ],
    writingPrompt:
      "Write a formal email (170–200 words) to a landlord or employer asking to change some terms of an agreement. Use at least five alternatives to if, including provided that, unless, in case and otherwise.",
    speakingPrompt:
      "Role-play a negotiation with a partner: one person is renting out a holiday flat in Marsa Matrouh, the other wants to rent it. Discuss conditions using as long as, on condition that, supposing and in case.",
  },
  "c1-4": {
    levelId: "c1",
    levelLabel: "C1 Advanced",
    lessonNumber: 4,
    title: "I was going to…",
    description:
      "Talk about plans, intentions and expectations seen from a point in the past, using was going to, was about to, was to (have done), was due to and would, and explain how plans changed.",
    vocabulary: [
      { word: "postpone", meaning: "to arrange for something to happen at a later time", example: "The exam was postponed because of the storm.", emoji: "⏸️", arabic: "يؤجّل" },
      { word: "call off", meaning: "to cancel an event that was planned", example: "They called off the match after the heavy rain.", emoji: "❌", arabic: "يُلغي" },
      { word: "on the verge of", meaning: "very close to doing or experiencing something", example: "He was on the verge of quitting when his manager offered him a promotion.", emoji: "🧗", arabic: "على وشك" },
      { word: "fall through", meaning: "to fail to happen as planned", example: "Our plan to open a shop fell through when the bank refused the loan.", emoji: "🕳️", arabic: "يفشل / لا يتم" },
      { word: "change of heart", meaning: "a change in someone's opinion or feelings about something", example: "She had a change of heart and decided to stay in Alexandria.", emoji: "💭", arabic: "تغيّر في الرأي أو الشعور" },
      { word: "last-minute", meaning: "happening or done at the latest possible time", example: "A last-minute problem with his visa delayed the whole trip.", emoji: "⏰", arabic: "في اللحظة الأخيرة" },
      { word: "intention", meaning: "something that you plan or want to do", example: "My intention was to finish the report before lunch.", emoji: "🎯", arabic: "نيّة / قصد" },
      { word: "unforeseen", meaning: "not expected or predicted", example: "Due to unforeseen circumstances, the concert will start an hour late.", emoji: "🌪️", arabic: "غير متوقّع" },
      { word: "setback", meaning: "a problem that delays or stops progress", example: "Losing the main sponsor was a serious setback for the project.", emoji: "📉", arabic: "انتكاسة / عقبة" },
      { word: "reconsider", meaning: "to think again about a decision, possibly to change it", example: "After talking to his parents, Omar reconsidered his choice of university.", emoji: "🔁", arabic: "يعيد النظر" },
      { word: "cut short", meaning: "to end something earlier than planned", example: "Their holiday in Hurghada was cut short by a family emergency.", emoji: "✂️", arabic: "يُنهي قبل الأوان / يختصر" },
      { word: "turn out", meaning: "to happen or develop in a particular way, often unexpectedly", example: "The delay turned out to be the best thing that could have happened.", emoji: "🔮", arabic: "يتّضح / يتبيّن" },
    ],
    dialogue: [
      { speaker: "Nour", text: "Omar! I thought you were going to be in Dubai by now." },
      { speaker: "Omar", text: "So did I. I was due to fly last Sunday. My bags were packed and everything." },
      { speaker: "Nour", text: "What happened? Did the job fall through?" },
      { speaker: "Omar", text: "Not exactly. I was just about to leave for the airport when the company called. They were going to merge two departments and wanted to postpone my start date." },
      { speaker: "Nour", text: "That's awful timing. How long for?" },
      { speaker: "Omar", text: "Three months at least. At first I was on the verge of cancelling the whole thing." },
      { speaker: "Nour", text: "I don't blame you. Were you going to look for something here instead?" },
      { speaker: "Omar", text: "That was my intention, yes. But then something unexpected happened. My old professor asked me to teach a course at the university this term." },
      { speaker: "Nour", text: "Really? You always said you would never go back to teaching!" },
      { speaker: "Omar", text: "I know. I was to have started a master's there years ago, but I chose a company job instead." },
      { speaker: "Nour", text: "So the delay turned out to be a good thing?" },
      { speaker: "Omar", text: "Absolutely. I've had a complete change of heart. I'm seriously reconsidering Dubai now." },
      { speaker: "Nour", text: "Well, little did we know last month that you'd end up back in a classroom!" },
    ],
    grammar: {
      title: "The future in the past",
      explanation:
        "We use future-in-the-past forms to describe how the future looked from a moment in the past. Was/were going to + infinitive shows a past plan or intention, often one that did not happen: 'I was going to call you, but I forgot.' Was/were about to means something was going to happen very soon: 'We were about to leave when it started raining.' Was/were to + infinitive is formal and describes official arrangements or destiny ('The minister was to open the bridge'); was/were to have + past participle shows the plan did not happen. Was/were due to describes scheduled events. Would is the past of will, used for predictions in reported speech and narratives: 'She knew she would succeed.' The past continuous can also describe past arrangements. A common mistake is using will instead of would: say 'I thought it would rain', not 'I thought it will rain'.",
      examples: [
        { sentence: "I was going to study medicine, but I changed my mind.", note: "was going to: past intention that didn't happen." },
        { sentence: "We were about to order when the power went off.", note: "was about to: on the point of happening." },
        { sentence: "The new bridge was to have opened in May, but the work was delayed.", note: "was to have + past participle: a formal plan that failed." },
        { sentence: "The train was due to arrive at 8:15, but it was forty minutes late.", note: "was due to: a scheduled time." },
        { sentence: "At that time, nobody knew that she would become a famous writer.", note: "would: the future seen from the past (destiny)." },
        { sentence: "I couldn't come to the party because I was flying to Aswan the next morning.", note: "past continuous for an arrangement." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "When was Omar supposed to fly to Dubai?", options: ["Last month", "Last Sunday", "Next week", "Three months ago"], correct: 1 },
      { question: "Why was Omar's start date postponed?", options: ["His visa was refused.", "He was ill.", "The company was going to merge two departments.", "The flight was cancelled."], correct: 2 },
      { question: "What new opportunity did Omar get?", options: ["Teaching a course at the university", "A job in Cairo", "A scholarship abroad", "A promotion at his old company"], correct: 0 },
      { question: "How does Omar feel about Dubai now?", options: ["He is more excited than ever.", "He has already cancelled it.", "He is angry with the company.", "He is seriously reconsidering it."], correct: 3 },
    ],
    grammarExercises: [
      { question: "I ___ call you last night, but my phone died.", options: ["will", "was going to", "am going to", "would have"], correct: 1 },
      { question: "We were ___ leave when the guests arrived.", options: ["about to", "due", "going", "on the verge to"], correct: 0 },
      { question: "In 2010, nobody imagined that smartphones ___ change our lives so much.", options: ["will", "are going to", "would", "were about"], correct: 2 },
      { question: "The conference ___ have taken place in March, but it was cancelled.", options: ["would", "was going", "was about to", "was to"], correct: 3 },
      { question: "Choose the correct sentence.", options: ["I thought it will be easy.", "I thought it would be easy.", "I thought it is going to be easy.", "I thought it was being easy."], correct: 1 },
      { question: "The flight was ___ land at 10 p.m., but it was diverted to Cairo.", options: ["due to", "about", "going", "would"], correct: 0 },
    ],
    examQuestions: [
      { question: "The match was ___ because of the sandstorm and will now be played next week.", options: ["cut short", "postponed", "reconsidered", "turned out"], correct: 1 },
      { question: "Our trip to Siwa ___ when the bus company went out of business.", options: ["called off", "fell through", "turned out", "reconsidered"], correct: 1 },
      { question: "She was on the ___ of giving up when she finally got the job offer.", options: ["side", "border", "verge", "line"], correct: 2 },
      { question: "I was ___ to say something, but he interrupted me.", options: ["due", "about", "to have", "verge"], correct: 1 },
      { question: "The ceremony ___ to have started at six, but the guests were late.", options: ["would", "were", "was", "was about"], correct: 2 },
      { question: "Due to ___ circumstances, today's lecture is cancelled.", options: ["unforeseen", "last-minute", "intentional", "postponed"], correct: 0 },
      { question: "He knew he ___ regret leaving so early.", options: ["will", "is going to", "would", "was about"], correct: 2 },
      { question: "The rain was a minor ___, but the festival still went ahead.", options: ["intention", "change of heart", "verge", "setback"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "If something 'turns out' well, it…", options: ["ends unexpectedly well", "is cancelled", "is postponed", "is planned carefully"], correct: 0 },
      { question: "I ___ buy a new laptop, but then prices went up.", options: ["will", "would have", "was going to", "am about to"], correct: 2 },
      { question: "Their holiday was ___ when Mariam's grandmother fell ill.", options: ["fallen through", "turned out", "reconsidered", "cut short"], correct: 3 },
      { question: "My ___ was to arrive early, but the traffic on the ring road was terrible.", options: ["setback", "intention", "verge", "breach"], correct: 1 },
    ],
    reading: {
      title: "The Plan That Never Was",
      text:
        "In the summer of 2019, Karim Saeed had his whole future planned. He was going to finish his engineering degree at Alexandria University, work for two years in a large construction company and then, by the age of twenty-eight, open his own firm. His parents approved, his professors were supportive, and he was due to begin his first job in October. Nothing, it seemed, could go wrong.\n\n" +
        "Then, in September, the company called. A major project had been delayed, and the position he was to have filled no longer existed. Karim was devastated. \"I was about to sign a lease on a flat near the office,\" he remembers. \"I'd already told everyone. I felt as if the ground had disappeared under my feet.\" For several weeks he applied for every engineering job he could find, but without experience, the replies were polite and short.\n\n" +
        "It was his younger sister, Salma, who suggested a different path. She was running a small online shop selling handmade products from their grandmother's village near Fayoum: baskets, pottery and embroidered cushions. Sales were growing, but the shop was chaotic. Orders were written on scraps of paper, deliveries were often late, and customers complained. \"Just help me for a month,\" she said, \"until you find a real job.\" Karim agreed, though his intention was to leave as soon as an engineering offer arrived.\n\n" +
        "What happened next was not part of anyone's plan. Karim discovered that the skills he had learned as an engineer, such as organising processes, measuring results and solving problems step by step, were exactly what the shop needed. He designed a simple system for tracking orders, arranged regular collections with a delivery company and redesigned the packaging so that fewer items broke on the road. Within six months, sales had tripled. The month he had promised became a year, and the year became a partnership.\n\n" +
        "Looking back, Karim admits that he had not expected to enjoy the work so much. \"If you'd told me in 2019 that I would be selling baskets, I would have laughed,\" he says. \"I thought I would spend my life on building sites.\" Today the business employs eleven people, most of them women from the village, and ships products across Egypt. Several engineering firms have since offered him jobs, but he has turned them all down.\n\n" +
        "He does not regret the setback that changed his direction. \"Plans are useful,\" he says, \"but they're only the story you tell yourself about the future. Sometimes the story you were going to live isn't the best one available.\" His sister puts it more simply: the job that fell through turned out to be the best thing that ever happened to the family.",
      questions: [
        { question: "What was Karim's original long-term plan?", options: ["To become a university professor", "To open his own engineering firm", "To move abroad", "To run an online shop"], correct: 1 },
        { question: "Why did Karim lose the job before starting it?", options: ["He failed his final exams.", "He refused the salary.", "A major project was delayed and the position disappeared.", "The company moved to Cairo."], correct: 2 },
        { question: "Which phrase in paragraph 2 shows a plan that did not happen?", options: ["the position he was to have filled", "for several weeks", "the replies were polite", "I'd already told everyone"], correct: 0 },
        { question: "What was Salma's business?", options: ["A delivery company", "A construction firm", "A café in Fayoum", "An online shop selling handmade products"], correct: 3 },
        { question: "What was Karim's intention when he started helping Salma?", options: ["To become her partner", "To leave as soon as he got an engineering offer", "To move to the village", "To sell the shop"], correct: 1 },
        { question: "How did Karim's engineering skills help the shop?", options: ["He organised processes and solved problems step by step.", "He built a new factory.", "He designed new baskets.", "He repaired the delivery vans."], correct: 0 },
        { question: "In paragraph 5, 'turned them all down' means…", options: ["accepted them all", "lowered their salaries", "refused them all", "forgot about them"], correct: 2 },
        { question: "What can we infer about the business's effect on the village?", options: ["It caused conflict in the village.", "Most villagers left to work in Cairo.", "It has had no effect.", "It has created jobs, especially for women."], correct: 3 },
        { question: "What does Karim mean by 'Plans… are only the story you tell yourself about the future'?", options: ["Planning is a waste of time.", "Plans are not guaranteed and better options may appear.", "He likes writing stories.", "He always follows his plans exactly."], correct: 1 },
        { question: "What is the overall tone of the text?", options: ["Reflective and positive", "Angry and bitter", "Sad and regretful", "Humorous and silly"], correct: 0 },
      ],
    },
    listening: {
      transcript:
        "Hi Mariam, it's Hassan. Sorry, I know I was supposed to send you the presentation last night. I was going to finish it after dinner, but then my laptop crashed, and I lost about half of it. I was about to call you, but it was nearly midnight, so I thought I'd better wait. Anyway, the meeting with the clients was due to start at ten, wasn't it? I've rewritten most of the slides this morning, and I'll email them to you by nine thirty at the latest. If that's too late, could we ask them to start at eleven instead? Call me back. Thanks.",
      questions: [
        { question: "What was Hassan supposed to do last night?", options: ["Call the clients", "Send Mariam the presentation", "Fix his laptop", "Go to a meeting"], correct: 1 },
        { question: "Why didn't he finish it?", options: ["He forgot about it.", "He was ill.", "His laptop crashed and he lost part of it.", "Mariam asked him to wait."], correct: 2 },
        { question: "Why didn't Hassan call Mariam last night?", options: ["It was nearly midnight.", "He didn't have her number.", "His phone was broken.", "He was still at work."], correct: 0 },
        { question: "What time was the meeting due to start?", options: ["At nine thirty", "At eleven", "At midnight", "At ten"], correct: 3 },
        { question: "What does Hassan suggest if his email is too late?", options: ["Cancelling the meeting", "Asking the clients to start at eleven", "Presenting without slides", "Meeting the next day"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "Tell us about a plan you had that didn't work out. What happened instead?", modelAnswer: "I was going to study in Germany after university, but my scholarship fell through. Instead I started teaching, which turned out to be what I really loved.", emoji: "🧭" },
      { question: "When you were a child, what did you think you would be when you grew up?", modelAnswer: "I was sure I would become a pilot, and I was going to join the air force. Later I realised I was much more interested in languages than in planes.", emoji: "✈️" },
      { question: "Is it better to make detailed plans or to stay flexible? Why?", modelAnswer: "I think we need both. Plans give us direction, but unforeseen setbacks happen, so being able to change course is just as important.", emoji: "🗺️" },
    ],
    writingPrompt:
      "Write a short story or personal account (180–220 words) about a plan that changed unexpectedly. Use at least five future-in-the-past forms, such as was going to, was about to, was due to, was to have and would.",
    speakingPrompt:
      "Talk for two minutes about where you thought you would be five years ago and how your life actually turned out. Use was going to, would and was about to naturally.",
  },
  "c1-5": {
    levelId: "c1",
    levelLabel: "C1 Advanced",
    lessonNumber: 5,
    title: "The development of ideas",
    description:
      "Use nominalisation (turning verbs and adjectives into nouns) to write in a more formal, academic style, and recognise how academic texts present ideas and their development.",
    vocabulary: [
      { word: "emergence", meaning: "the process of appearing or becoming known", example: "The emergence of online platforms changed how students prepare for exams.", emoji: "🌅", arabic: "ظهور / بروز" },
      { word: "expansion", meaning: "an increase in size, number or importance", example: "The rapid expansion of the city created new transport problems.", emoji: "📏", arabic: "توسّع" },
      { word: "reliance", meaning: "the state of depending on someone or something", example: "Our reliance on mobile phones has grown enormously.", emoji: "📱", arabic: "اعتماد" },
      { word: "implementation", meaning: "the act of putting a plan or system into action", example: "The implementation of the new curriculum took three years.", emoji: "🛠️", arabic: "تنفيذ / تطبيق" },
      { word: "assessment", meaning: "the process of judging or measuring the quality or level of something", example: "Continuous assessment gives teachers a clearer picture of progress.", emoji: "📊", arabic: "تقييم" },
      { word: "contribute to", meaning: "to be one of the causes of something", example: "Several factors contributed to the success of the programme.", emoji: "➕", arabic: "يسهم في" },
      { word: "phenomenon", meaning: "something that exists or happens, especially something unusual or interesting", example: "Private tutoring is a widespread phenomenon in many countries.", emoji: "🌀", arabic: "ظاهرة" },
      { word: "significant", meaning: "large or important enough to have an effect or be noticed", example: "There has been a significant increase in the number of online courses.", emoji: "❗", arabic: "ملحوظ / مهمّ" },
      { word: "accessibility", meaning: "how easy something is to reach, use or understand", example: "The accessibility of free lessons online has helped many rural students.", emoji: "♿", arabic: "إمكانية الوصول / سهولة الإتاحة" },
      { word: "adoption", meaning: "the act of starting to use a new idea, method or technology", example: "The adoption of digital textbooks was slower than expected.", emoji: "📲", arabic: "تبنّي / اعتماد (فكرة أو تقنية)" },
      { word: "transformation", meaning: "a complete change in the form or nature of something", example: "The last decade saw a transformation in the way people shop.", emoji: "🦋", arabic: "تحوّل جذري" },
      { word: "drawback", meaning: "a disadvantage or problem that makes something less attractive", example: "The main drawback of online learning is the lack of personal contact.", emoji: "👎", arabic: "عيب / سلبية" },
    ],
    dialogue: [
      { speaker: "Mariam", text: "Dr Hassan, could you look at the introduction to my essay? I feel it sounds too informal." },
      { speaker: "Dr Hassan", text: "Of course. Your first sentence is 'Lots of people started learning online because things changed fast.' What's the main idea there?" },
      { speaker: "Mariam", text: "That online learning grew because technology developed quickly." },
      { speaker: "Dr Hassan", text: "Good. In academic writing, we often turn those verbs into nouns. 'Grew' becomes 'growth' and 'developed' becomes 'development'." },
      { speaker: "Mariam", text: "So: 'The growth of online learning was a result of the rapid development of technology'?" },
      { speaker: "Dr Hassan", text: "Exactly. Notice how 'quickly' became the adjective 'rapid'. The sentence is denser and more objective." },
      { speaker: "Mariam", text: "It sounds much more professional. But doesn't it make the text harder to read?" },
      { speaker: "Dr Hassan", text: "It can, if you overdo it. Too many nouns in a row and the reader gets lost. Balance is the key." },
      { speaker: "Mariam", text: "What about this one: 'Because students depend on phones, they read less'?" },
      { speaker: "Dr Hassan", text: "Try making 'depend' a noun. What do you get?" },
      { speaker: "Mariam", text: "'Students' increasing reliance on phones has led to a decline in reading.'" },
      { speaker: "Dr Hassan", text: "Excellent. 'Led to a decline' is a typical academic phrase for cause and effect." },
      { speaker: "Mariam", text: "Thank you. I'll revise the whole introduction tonight." },
    ],
    grammar: {
      title: "Nominalisation in academic writing",
      explanation:
        "Nominalisation means expressing actions and qualities as nouns instead of verbs or adjectives: 'The city grew rapidly' becomes 'the rapid growth of the city'. Academic and formal writing uses it to sound objective, to pack more information into fewer words and to make an idea the subject of the next sentence. Typical patterns are noun + of ('the analysis of data'), adjective + noun ('a significant increase'), and possessive forms ('the government's decision'). Adverbs usually become adjectives (quickly → rapid growth), and the verb is often replaced by a general one such as lead to, result in, cause or contribute to. Common noun endings are -tion, -ment, -ance/-ence, -ity, -ness and -al. Be careful not to overuse it: too many abstract nouns make a text heavy and unclear. Also check the correct noun form, e.g. 'the arrival', not 'the arrivation'.",
      examples: [
        { sentence: "The population increased sharply. → There was a sharp increase in the population.", note: "verb + adverb → adjective + noun." },
        { sentence: "Prices rose, so people bought less. → The rise in prices resulted in a reduction in spending.", note: "Two clauses become one sentence with 'resulted in'." },
        { sentence: "The company decided to close the factory, which shocked workers. → The company's decision to close the factory shocked workers.", note: "Possessive + noun replaces subject + verb." },
        { sentence: "Because the roads are so accessible, tourism has grown. → The accessibility of the roads has contributed to the growth of tourism.", note: "Adjective → noun (accessible → accessibility)." },
        { sentence: "Researchers analysed the results carefully. → A careful analysis of the results was carried out.", note: "Objective, impersonal style common in reports." },
        { sentence: "When the new system was introduced, errors fell. → The introduction of the new system led to a fall in errors.", note: "Nominalised idea becomes the subject." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "Why does Mariam ask Dr Hassan for help?", options: ["Her essay is too long.", "Her introduction sounds too informal.", "She missed the deadline.", "She doesn't understand the topic."], correct: 1 },
      { question: "According to Dr Hassan, what happens if you overuse nominalisation?", options: ["The text becomes more objective.", "The essay gets a higher mark.", "The reader can get lost.", "The sentences become shorter."], correct: 2 },
      { question: "How does Mariam change 'Because students depend on phones'?", options: ["Students' increasing reliance on phones", "Students are depending on phones", "Phones are what students depend on", "The dependent students of phones"], correct: 0 },
      { question: "What will Mariam do tonight?", options: ["Start a new essay", "Read about technology", "Meet Dr Hassan again", "Revise the whole introduction"], correct: 3 },
    ],
    grammarExercises: [
      { question: "Choose the nominalised form: 'The number of tourists increased dramatically.'", options: ["The number of tourists was dramatic increasing.", "There was a dramatic increase in the number of tourists.", "Tourists dramatically increased the number.", "The increase dramatically of tourists."], correct: 1 },
      { question: "What is the noun form of 'analyse'?", options: ["analysation", "analysing", "analyst's", "analysis"], correct: 3 },
      { question: "The ___ of the new metro line has reduced traffic in the city centre.", options: ["opening", "opened", "open", "opens"], correct: 0 },
      { question: "Rewrite: 'The government decided to raise fees.' → 'The government's ___ to raise fees…'", options: ["deciding", "decisive", "decision", "decided"], correct: 2 },
      { question: "The ___ in prices led to a fall in demand.", options: ["rise", "rising up", "rose", "risen"], correct: 0 },
      { question: "Which sentence is the most formal and academic?", options: ["Lots of kids don't go to school, which is bad.", "Kids are not going to school, so that's a problem.", "The low level of school attendance is a cause for concern.", "School is something many kids skip a lot."], correct: 2 },
    ],
    examQuestions: [
      { question: "The ___ of social media has changed the way news spreads.", options: ["emergence", "emerge", "emerging up", "emerged"], correct: 0 },
      { question: "One ___ of studying online is that you can feel isolated.", options: ["adoption", "drawback", "phenomenon", "expansion"], correct: 1 },
      { question: "The ___ of the new policy took longer than planned.", options: ["implement", "implemented", "implementing of", "implementation"], correct: 3 },
      { question: "Poor sleep can ___ low performance at school.", options: ["contribute to", "rely on", "emerge from", "assess"], correct: 0 },
      { question: "Rewrite in academic style: 'People rely heavily on cars.' → 'There is a heavy ___ on cars.'", options: ["relying", "reliance", "reliable", "reliant"], correct: 1 },
      { question: "Ramps and lifts improve the ___ of public buildings for wheelchair users.", options: ["accessibility", "assessment", "adoption", "expansion"], correct: 0 },
      { question: "Choose the correct noun form: 'The ___ of the guests was delayed by traffic.'", options: ["arrivation", "arriving", "arrival", "arrive"], correct: 2 },
      { question: "The use of mobile wallets is a relatively new ___ in Egypt.", options: ["drawback", "reliance", "assessment", "phenomenon"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "What is the noun form of 'expand'?", options: ["expandment", "expansion", "expansive", "expanding"], correct: 1 },
      { question: "Nominalisation mainly makes writing more…", options: ["formal and objective", "emotional and personal", "informal and chatty", "poetic"], correct: 0 },
      { question: "The ___ of cash payments has fallen as cards have become popular.", options: ["significant", "significantly", "importance", "contribute"], correct: 2 },
      { question: "Rewrite: 'The school changed its timetable completely.' → 'There was a complete ___ of the school timetable.'", options: ["transform", "transforming", "transformed", "transformation"], correct: 3 },
    ],
    reading: {
      title: "From Classroom to Screen: The Development of Online Learning",
      text:
        "Over the past two decades, the emergence of online education has brought about a significant transformation in the way people learn. What began as a limited phenomenon, largely confined to universities in wealthy countries, has developed into a global industry. In Egypt, as elsewhere, the expansion of internet access and the widespread ownership of smartphones have contributed to the rapid adoption of digital learning by students of all ages.\n\n" +
        "The early development of online learning was characterised by a heavy reliance on text. Courses typically consisted of documents to be read and forms to be completed, with little interaction between learners and teachers. The introduction of video platforms marked a turning point. The availability of recorded lectures allowed students to study at their own pace, while the later arrival of live video lessons made real-time communication possible across great distances. In Egypt, the growth of educational channels run by individual teachers became a notable feature of this period, particularly in subjects such as languages, mathematics and science.\n\n" +
        "The closure of schools and universities in many countries in 2020 led to a sudden acceleration in this process. Within weeks, institutions that had shown little interest in digital methods were forced into the large-scale implementation of online teaching. This period exposed both the strengths and the weaknesses of the model. On the one hand, the continuation of education was possible despite extraordinary circumstances. On the other hand, the lack of reliable connections in some areas and the shortage of devices in many families revealed serious inequalities in accessibility.\n\n" +
        "Research into the effectiveness of online learning has produced mixed results. Several studies suggest that the flexibility of digital courses leads to improvements in motivation among adult learners, who often combine study with work and family responsibilities. However, the absence of face-to-face contact remains a major drawback, especially for younger learners, whose concentration and social development may depend on the physical presence of teachers and classmates. In addition, the assessment of learning online raises difficult questions about fairness and the prevention of cheating.\n\n" +
        "In response to these findings, many educators now favour a combination of the two approaches, often described as blended learning. In this model, the delivery of information takes place online, while classroom time is reserved for discussion, practice and personal feedback. The success of this approach depends largely on the careful design of courses and on the training of teachers, many of whom received little preparation for digital teaching.\n\n" +
        "It seems likely that the future of education will involve neither the complete replacement of classrooms nor a return to the methods of the past. Rather, the development of online learning illustrates a broader pattern in the history of ideas: new tools rarely eliminate older ones, but they do force a reconsideration of their purpose.",
      questions: [
        { question: "According to the text, what helped the rapid adoption of digital learning in Egypt?", options: ["Lower university fees", "The expansion of internet access and smartphone ownership", "A government law", "The closure of private schools"], correct: 1 },
        { question: "What characterised early online courses?", options: ["Live video lessons", "Constant interaction with teachers", "A heavy reliance on text", "Group projects"], correct: 2 },
        { question: "What does 'marked a turning point' in paragraph 2 suggest about video platforms?", options: ["They caused an important change in direction.", "They were a temporary trend.", "They failed to attract students.", "They replaced teachers entirely."], correct: 0 },
        { question: "What happened in 2020, according to the text?", options: ["Online learning was banned.", "Video platforms were invented.", "Universities stopped teaching languages.", "The closure of schools caused a sudden acceleration of online teaching."], correct: 3 },
        { question: "What weakness did the 2020 period reveal?", options: ["Teachers refused to teach online.", "Inequalities in access to connections and devices", "Online exams were too easy.", "Students preferred textbooks."], correct: 1 },
        { question: "Who, according to research, may benefit most from the flexibility of online courses?", options: ["Young children", "Teachers", "Adult learners with other responsibilities", "University professors"], correct: 2 },
        { question: "What is 'blended learning'?", options: ["Learning only through video", "Studying several languages at once", "A combination of online and classroom learning", "Learning without assessment"], correct: 2 },
        { question: "Which phrase is an example of nominalisation?", options: ["the careful design of courses", "students study", "it seems likely", "teachers received"], correct: 0 },
        { question: "What is the writer's conclusion about the future of education?", options: ["Classrooms will disappear completely.", "Online learning will soon end.", "Teachers will no longer need training.", "New tools will change, but not completely replace, older ones."], correct: 3 },
        { question: "The overall style of the text is best described as…", options: ["informal and personal", "humorous", "academic and objective", "angry and persuasive"], correct: 2 },
      ],
    },
    listening: {
      transcript:
        "In today's lecture, we'll look at the development of public transport in Alexandria. The introduction of the tram in the nineteenth century was a major step in the expansion of the city eastwards. Over the following decades, the growth of the population and the increasing reliance on private cars led to serious congestion. More recently, the planned modernisation of the Abu Qir railway line has been seen as a possible solution. However, the implementation of such large projects always involves difficulties, including the temporary disruption of daily life for residents. In the second half of the lecture, we'll consider the assessment of these projects.",
      questions: [
        { question: "What is the topic of the lecture?", options: ["The history of Alexandria's port", "The development of public transport in Alexandria", "Car manufacturing in Egypt", "Tourism on the north coast"], correct: 1 },
        { question: "What helped the city expand eastwards?", options: ["The introduction of the tram", "The building of new roads", "The opening of the airport", "The growth of tourism"], correct: 0 },
        { question: "What led to serious congestion?", options: ["The closure of the tram", "Bad weather", "Population growth and reliance on private cars", "A lack of taxis"], correct: 2 },
        { question: "What is mentioned as a difficulty of large projects?", options: ["They are always cancelled.", "They are too cheap.", "Nobody uses them.", "They temporarily disrupt residents' daily lives."], correct: 3 },
        { question: "What will the second half of the lecture deal with?", options: ["The history of the tram", "The assessment of these projects", "Student questions", "Car ownership"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "What has been the most significant transformation in daily life in Egypt in the last ten years?", modelAnswer: "In my view, the most significant change has been the expansion of mobile internet. Our reliance on phones for payments, learning and communication has grown enormously.", emoji: "📶" },
      { question: "Do you prefer studying online or in a classroom? Why?", modelAnswer: "I prefer a combination of both. The flexibility of online lessons is useful, but the absence of real interaction in a purely online course is a real drawback for me.", emoji: "💻" },
      { question: "Why do you think academic writing uses so many nouns?", modelAnswer: "I think nouns make ideas sound more objective and allow writers to include more information in one sentence. However, too many can make the text hard to follow.", emoji: "🎓" },
    ],
    writingPrompt:
      "Rewrite a short informal paragraph about how technology has changed your city into an academic paragraph (150–180 words). Use at least six nominalisations, such as 'the growth of', 'the introduction of' and 'a significant increase in'.",
    speakingPrompt:
      "Give a two-minute mini-presentation on how one area of life in Egypt (transport, shopping, education or health) has developed over the last twenty years. Use formal noun phrases to describe the changes.",
  },
  "c1-6": {
    levelId: "c1",
    levelLabel: "C1 Advanced",
    lessonNumber: 6,
    title: "It is believed that…",
    description:
      "Use impersonal passive structures (It is believed that…, He is thought to have…) and distancing language (apparently, allegedly, seem to) to report claims and information without stating that they are certainly true.",
    vocabulary: [
      { word: "archaeologist", meaning: "a person who studies ancient people by digging up and examining their remains and objects", example: "The archaeologist spent ten years excavating the site near Alexandria.", emoji: "⛏️", arabic: "عالم آثار" },
      { word: "excavation", meaning: "the process of digging in the ground to find ancient objects", example: "The excavation revealed the foundations of a Roman house.", emoji: "🏺", arabic: "تنقيب / حفريات" },
      { word: "legend", meaning: "an old story that may or may not be true", example: "According to legend, the lighthouse could be seen from fifty kilometres away.", emoji: "📜", arabic: "أسطورة" },
      { word: "allegedly", meaning: "said to be true, but without proof", example: "The statue was allegedly taken from the city centuries ago.", emoji: "🤷", arabic: "يُزعم أنّ / حسبما يُدّعى" },
      { word: "speculation", meaning: "guesses or ideas about something without enough information to be certain", example: "There has been a lot of speculation about the location of the tomb.", emoji: "💭", arabic: "تكهّنات" },
      { word: "unearth", meaning: "to find something buried in the ground, or to discover something hidden", example: "Divers unearthed several stone blocks from the harbour floor.", emoji: "🔦", arabic: "يكشف / يستخرج من باطن الأرض" },
      { word: "artefact", meaning: "an object made by people, especially one of historical interest", example: "The museum displays artefacts from the Ptolemaic period.", emoji: "🗿", arabic: "قطعة أثرية" },
      { word: "remains", meaning: "the parts of something that are left after the rest has been destroyed", example: "The remains of an ancient wall can still be seen near the shore.", emoji: "🧱", arabic: "بقايا / أطلال" },
      { word: "conflicting", meaning: "different and impossible to believe at the same time", example: "Historians have given conflicting accounts of what happened.", emoji: "⚔️", arabic: "متضارب" },
      { word: "verify", meaning: "to check or prove that something is true", example: "Scientists are trying to verify the age of the bones.", emoji: "✅", arabic: "يتحقّق من" },
      { word: "reportedly", meaning: "according to what some people say or what has been reported", example: "The building was reportedly damaged by an earthquake in the fourteenth century.", emoji: "📰", arabic: "حسبما أُفيد / وفقًا للتقارير" },
      { word: "submerged", meaning: "under the surface of water", example: "Part of the ancient royal quarter is now submerged under the sea.", emoji: "🌊", arabic: "مغمور بالمياه" },
    ],
    dialogue: [
      { speaker: "Youssef", text: "Did you see the documentary last night about the Lighthouse of Alexandria?" },
      { speaker: "Laila", text: "I did! It's said to have been more than a hundred metres tall. Can you imagine?" },
      { speaker: "Youssef", text: "Apparently it was one of the tallest buildings in the world for centuries." },
      { speaker: "Laila", text: "And it's believed that a series of earthquakes eventually destroyed it." },
      { speaker: "Youssef", text: "Right. Some of the stones are thought to have been used later to build Qaitbay Citadel." },
      { speaker: "Laila", text: "I didn't know that. What about the blocks divers found in the harbour?" },
      { speaker: "Youssef", text: "They're understood to be parts of the lighthouse, but not every expert agrees." },
      { speaker: "Laila", text: "There seem to be lots of conflicting theories. What about Alexander the Great's tomb?" },
      { speaker: "Youssef", text: "That's the big mystery. It's generally assumed to be somewhere under the modern city." },
      { speaker: "Laila", text: "My uncle claims a friend of his allegedly saw part of it under a mosque. I don't believe it, though." },
      { speaker: "Youssef", text: "Ha! Stories like that are told every few years. None of them has ever been verified." },
      { speaker: "Laila", text: "It's strange to think that we might be walking over it every day." },
      { speaker: "Youssef", text: "Exactly. Alexandria is reported to have more history underground than above it!" },
    ],
    grammar: {
      title: "Impersonal passive and distancing language",
      explanation:
        "To report beliefs or claims without saying who holds them, and without stating they are definitely true, we use impersonal passives with verbs such as believe, think, say, report, claim, know, expect and consider. Pattern 1: It + passive + that-clause: 'It is believed that the tomb lies under the city.' Pattern 2: Subject + passive + to-infinitive: 'The tomb is believed to lie under the city.' Use a perfect infinitive for earlier events ('He is said to have built it') and a continuous infinitive for actions in progress ('They are thought to be working on a new site'). With 'there', use 'There is said to be…'. Other distancing devices include seem/appear to, apparently, allegedly, reportedly and according to. A common mistake is mixing the patterns: 'It is believed to be that…' or 'He is believed that he…' are wrong.",
      examples: [
        { sentence: "It is believed that the lighthouse was destroyed by earthquakes.", note: "It + passive + that-clause." },
        { sentence: "The lighthouse is believed to have been destroyed by earthquakes.", note: "Subject + passive + perfect passive infinitive (earlier event)." },
        { sentence: "The divers are reported to be searching a new area of the harbour.", note: "Continuous infinitive: action happening now." },
        { sentence: "There is said to be a hidden tunnel beneath the old fort.", note: "There + passive + to be." },
        { sentence: "The museum's director has allegedly sold several items.", note: "allegedly: a claim that is not proved." },
        { sentence: "The two sites appear to be connected.", note: "appear/seem to: the writer avoids full certainty." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What are Youssef and Laila talking about?", options: ["A trip to Cairo", "A documentary about the Lighthouse of Alexandria", "A new museum opening", "A history exam"], correct: 1 },
      { question: "What is thought to have happened to some of the lighthouse's stones?", options: ["They were sold abroad.", "They were used to build Qaitbay Citadel.", "They were taken to a museum in Cairo.", "They were thrown into the sea."], correct: 1 },
      { question: "Why doesn't Laila believe her uncle's story?", options: ["Stories like it have never been verified.", "Her uncle never visits mosques.", "She has seen the real tomb.", "The documentary proved it was false."], correct: 0 },
      { question: "Where is Alexander's tomb generally assumed to be?", options: ["In the harbour", "In Siwa", "In the Qaitbay Citadel", "Somewhere under the modern city"], correct: 3 },
    ],
    grammarExercises: [
      { question: "It ___ that the castle was built in the fifteenth century.", options: ["believes", "is believed", "is believing", "believed to be"], correct: 1 },
      { question: "The tomb is thought ___ under the old city centre.", options: ["to lie", "that it lies", "lying", "it lies"], correct: 0 },
      { question: "The ship is said ___ in a storm in 1798.", options: ["to sink", "sinking", "to have sunk", "that it sank"], correct: 2 },
      { question: "There ___ to be treasure hidden in the old house.", options: ["says", "is saying", "is said it", "is said"], correct: 3 },
      { question: "Choose the correct sentence.", options: ["He is believed that he stole the money.", "It is believed him to have stolen the money.", "He is believed to have stolen the money.", "He believed to have stolen the money."], correct: 2 },
      { question: "The team is reported ___ on a new excavation at the moment.", options: ["to be working", "to have worked", "working", "that it works"], correct: 0 },
    ],
    examQuestions: [
      { question: "The ___ took three years and uncovered an entire Roman street.", options: ["legend", "excavation", "speculation", "remains"], correct: 1 },
      { question: "The pharaoh is known ___ several temples along the Nile.", options: ["to build", "to have built", "building", "that he built"], correct: 1 },
      { question: "The minister ___ received gifts from the company, but there is no proof.", options: ["allegedly", "verified", "conflicting", "submerged"], correct: 0 },
      { question: "The ___ of an old mosque were found under the new market.", options: ["artefact", "legend", "remains", "excavation"], correct: 2 },
      { question: "It ___ that more than a million people visited the festival.", options: ["estimates", "is estimating", "estimated", "is estimated"], correct: 3 },
      { question: "Scientists still need to ___ whether the coins are genuine.", options: ["unearth", "verify", "speculate", "allege"], correct: 1 },
      { question: "Witnesses gave ___ descriptions, so the police didn't know who to believe.", options: ["submerged", "conflicting", "alleged", "excavated"], correct: 1 },
      { question: "Choose the sentence that does NOT express certainty.", options: ["The city was founded in 331 BC.", "The tomb appears to have been moved several times.", "Alexandria is on the Mediterranean.", "The museum opens at nine."], correct: 1 },
    ],
    homeworkQuestions: [
      { question: "'Submerged' means…", options: ["under water", "under the ground", "very old", "destroyed by fire"], correct: 0 },
      { question: "The lighthouse is said ___ for more than 1,500 years.", options: ["to stand", "to have stood", "standing", "that it stood"], correct: 1 },
      { question: "There ___ to be a secret room in the old palace.", options: ["is rumoured", "rumours", "is rumouring", "rumoured"], correct: 0 },
      { question: "Which word introduces a claim that is NOT proved?", options: ["certainly", "clearly", "definitely", "allegedly"], correct: 3 },
    ],
    reading: {
      title: "The City Beneath the City",
      text:
        "Few cities in the world can claim a past as rich, or as mysterious, as Alexandria's. Founded in 331 BC, the city is said to have been planned by Alexander the Great himself, who reportedly marked out its streets using grain when no chalk could be found. Whether or not the story is true, it captures something important about the city: much of what we know about ancient Alexandria comes from accounts that cannot easily be verified.\n\n" +
        "The most famous of these mysteries concerns Alexander's own tomb. After his death in Babylon in 323 BC, his body is known to have been taken to Egypt, and it is generally believed that it was eventually placed in a magnificent tomb in Alexandria. Ancient writers describe visitors, including Roman emperors, coming to see it. After the fourth century AD, however, the references stop. The tomb is thought to have been destroyed, hidden or simply forgotten during a period of unrest, and its location has been the subject of speculation ever since.\n\n" +
        "Over the past two centuries, there have been dozens of attempts to find it. Some searchers have focused on the area around the Nabi Daniel Mosque, where, according to local tradition, the tomb is supposed to lie. Others have looked at the ancient cemeteries of the city. In the 1990s, one archaeologist even claimed to have found it in the Siwa Oasis, hundreds of kilometres away, although her conclusions were widely rejected by other experts. None of these claims has ever been confirmed, and the evidence remains conflicting.\n\n" +
        "Part of the difficulty is that ancient Alexandria is now largely buried beneath the modern city, and part of it lies under the sea. Earthquakes and rising water levels are believed to have caused sections of the ancient royal quarter to sink into the eastern harbour. Since the 1990s, underwater teams have unearthed thousands of artefacts there, including statues, columns and huge stone blocks, some of which are understood to have come from the famous lighthouse. These discoveries suggest that a great deal of the city's history may still be waiting beneath the waves.\n\n" +
        "Excavation on land is even harder. It is estimated that most of the ancient city lies under apartment blocks, roads and shops, where large-scale digging is impossible. Archaeologists often get only a few weeks to examine a site before construction begins. As a result, discoveries are frequently made by chance, when builders dig foundations for a new building and find remains that nobody expected.\n\n" +
        "Perhaps this is why the legend of Alexander's tomb continues to fascinate people. Rumours appear regularly in newspapers and online, each one allegedly offering new proof. Most experts treat them with caution. Yet few would completely rule out the possibility that, one day, a builder's shovel might strike something extraordinary. In Alexandria, it seems, the past is never entirely buried.",
      questions: [
        { question: "According to the text, how is Alexander said to have marked out the city's streets?", options: ["With chalk", "With grain", "With stones", "With rope"], correct: 1 },
        { question: "What do ancient writers say about Alexander's tomb?", options: ["It was in Babylon.", "It was never built.", "Visitors, including Roman emperors, came to see it.", "It was under the sea."], correct: 2 },
        { question: "What happened to the references to the tomb after the fourth century AD?", options: ["They stopped.", "They became more detailed.", "They moved to Siwa.", "They were translated into Arabic."], correct: 0 },
        { question: "How did other experts react to the claim that the tomb was in Siwa?", options: ["They confirmed it.", "They ignored it completely.", "They started digging there.", "They widely rejected it."], correct: 3 },
        { question: "Why have parts of the ancient royal quarter ended up under water?", options: ["They were deliberately flooded.", "Earthquakes and rising water levels are believed to be the cause.", "The harbour was extended.", "A dam was built nearby."], correct: 1 },
        { question: "In paragraph 4, 'unearthed' is closest in meaning to…", options: ["destroyed", "sold", "discovered", "buried"], correct: 2 },
        { question: "Why is excavation on land especially difficult?", options: ["Most of the ancient city lies under modern buildings and roads.", "The ground is too hard.", "It is illegal to dig in Alexandria.", "There are no archaeologists in the city."], correct: 0 },
        { question: "What can we infer about many discoveries in Alexandria?", options: ["They are planned for years.", "They are always made underwater.", "They are usually fake.", "They often happen by accident during building work."], correct: 3 },
        { question: "Why does the writer use phrases such as 'is said to' and 'reportedly'?", options: ["To show strong personal opinions", "To show that some information is not certain", "To make the text informal", "To criticise archaeologists"], correct: 1 },
        { question: "What is the tone of the final paragraph?", options: ["Angry", "Bored", "Cautious but hopeful", "Completely certain"], correct: 2 },
      ],
    },
    listening: {
      transcript:
        "And now the local news. Workers building a new car park in central Alexandria have reportedly uncovered the remains of what is thought to be a Roman-era building. The site has been closed while archaeologists examine it. According to a source at the antiquities authority, several pieces of pottery and a section of mosaic floor are said to be in very good condition. It is not yet known how large the building was or what it was used for, and officials have asked people not to spread rumours online. Further details are expected to be announced at a press conference on Thursday.",
      questions: [
        { question: "Who made the discovery?", options: ["Divers", "Workers building a car park", "University students", "Tourists"], correct: 1 },
        { question: "What is the building thought to be?", options: ["A Roman-era building", "A Pharaonic temple", "A modern house", "Alexander's tomb"], correct: 0 },
        { question: "What is said to be in very good condition?", options: ["The walls and roof", "Gold coins", "Pottery and a section of mosaic floor", "Statues"], correct: 2 },
        { question: "What have officials asked people to do?", options: ["Visit the site", "Send photos", "Donate money", "Not spread rumours online"], correct: 3 },
        { question: "When are further details expected?", options: ["Tomorrow morning", "At a press conference on Thursday", "Next month", "They will not be announced"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "Why do people find historical mysteries so fascinating?", modelAnswer: "I think it's because they leave space for imagination. When something is only believed to be true, everyone can have their own theory.", emoji: "🕵️" },
      { question: "How can you tell whether a story you read online is reliable?", modelAnswer: "I check whether the information is reported by several trusted sources. If a story only says something allegedly happened, with no evidence, I treat it with caution.", emoji: "🔎" },
      { question: "Should construction be stopped when ancient remains are found? Why or why not?", modelAnswer: "It depends on the importance of the find. Ideally, archaeologists should be given enough time to study it, even if this causes delays for builders.", emoji: "🚧" },
    ],
    writingPrompt:
      "Write a short news report (170–200 words) about an imaginary archaeological discovery in an Egyptian city. Use at least five impersonal passive structures and two distancing words such as reportedly or allegedly.",
    speakingPrompt:
      "Present a local legend, rumour or historical mystery you know for two minutes. Use expressions like 'It is said that…', 'He is believed to have…' and 'Apparently…' to show which parts are not certain.",
  },
  "c1-7": {
    levelId: "c1",
    levelLabel: "C1 Advanced",
    lessonNumber: 7,
    title: "Having finished the work…",
    description:
      "Use adverbial participle clauses (Having finished…, Feeling tired…, Built in 1900…) to link actions, give reasons and add background in a concise, natural way, and avoid dangling participles.",
    vocabulary: [
      { word: "volunteer", meaning: "a person who does work without being paid, usually to help others", example: "More than fifty volunteers helped to pack the food boxes.", emoji: "🙋", arabic: "متطوّع" },
      { word: "distribute", meaning: "to give things to a number of people", example: "The boxes were distributed to families in the poorest areas of the city.", emoji: "📦", arabic: "يوزّع" },
      { word: "coordinate", meaning: "to organise different people or activities so they work well together", example: "Salma coordinated the teams so that no street was visited twice.", emoji: "🧭", arabic: "ينسّق" },
      { word: "donation", meaning: "money or goods given to help a person or organisation", example: "A local bakery made a generous donation of bread every evening.", emoji: "🎁", arabic: "تبرّع" },
      { word: "logistics", meaning: "the detailed organisation of a complicated activity, especially moving goods", example: "The logistics of delivering 2,000 meals before sunset were extremely complex.", emoji: "🚚", arabic: "الخدمات اللوجستية / التنظيم والإمداد" },
      { word: "initiative", meaning: "a new plan or action to solve a problem; also the ability to act without being told", example: "The initiative was started by a group of university students.", emoji: "💡", arabic: "مبادرة" },
      { word: "in need", meaning: "not having enough money, food or help", example: "The charity supports families in need throughout the year.", emoji: "🤲", arabic: "محتاج" },
      { word: "allocate", meaning: "to give something officially for a particular purpose", example: "We allocated half of the budget to medicine.", emoji: "📊", arabic: "يخصّص" },
      { word: "recruit", meaning: "to find new people to join a group or organisation", example: "They recruited new volunteers through social media.", emoji: "📣", arabic: "يجنّد / يستقطب" },
      { word: "beneficiary", meaning: "a person who receives help or an advantage from something", example: "Each beneficiary received a box of rice, oil, lentils and dates.", emoji: "🧺", arabic: "مستفيد" },
      { word: "exhausted", meaning: "extremely tired", example: "Exhausted after a long day, the volunteers broke their fast together.", emoji: "😩", arabic: "منهك" },
      { word: "meticulous", meaning: "very careful about every small detail", example: "Her meticulous records meant that no family was forgotten.", emoji: "🔬", arabic: "دقيق جدًا / متأنٍّ" },
    ],
    dialogue: [
      { speaker: "Salma", text: "Ahmed, having checked the list twice, I'm sure we're short of forty boxes." },
      { speaker: "Ahmed", text: "Forty? Knowing how many donations came in last week, I thought we'd have extra." },
      { speaker: "Salma", text: "We would have, but three new families registered this morning. Seeing their situation, I couldn't say no." },
      { speaker: "Ahmed", text: "Of course not. Let me call the supermarket in Sidi Gaber. Having helped us last year, they might do it again." },
      { speaker: "Salma", text: "Good idea. While you're calling, I'll reorganise the delivery routes." },
      { speaker: "Ahmed", text: "Done! They've agreed to send twenty boxes, packed and ready." },
      { speaker: "Salma", text: "Brilliant. That leaves twenty. Given the time we have, could we pack them ourselves?" },
      { speaker: "Ahmed", text: "If we recruit a few more people, yes. Posted on the group chat, a message gets answers in minutes." },
      { speaker: "Salma", text: "True. Not wanting to overload anyone, let's ask for just five volunteers." },
      { speaker: "Ahmed", text: "Great. And after finishing the packing, we can start the deliveries in Karmouz." },
      { speaker: "Salma", text: "We'll need to be quick. Arriving after sunset, we'd make people wait for their iftar." },
      { speaker: "Ahmed", text: "Don't worry. Having done this for three Ramadans, we know the logistics by heart." },
      { speaker: "Salma", text: "That's true. Exhausted or not, this is my favourite part of the year." },
    ],
    grammar: {
      title: "Adverbial participle clauses",
      explanation:
        "Participle clauses make writing shorter and more formal by replacing a full clause with a participle. A present participle (-ing) shows an action at the same time or a reason: 'Feeling tired, she went home' (= because she felt tired). A perfect participle (having + past participle) shows an action completed before the main action: 'Having finished the report, he left.' A past participle has a passive meaning: 'Built in 1900, the house needs repairs.' Use 'having been + past participle' for a completed passive action. Conjunctions can be kept for clarity: after, before, while, when, since, once, although ('After finishing…'). Negatives put not before the participle: 'Not knowing the way, we took a taxi.' The subject of the participle clause must be the same as the subject of the main clause. A common mistake is the dangling participle: 'Walking down the street, the shop was closed' wrongly suggests the shop was walking.",
      examples: [
        { sentence: "Having finished the packing, the volunteers started the deliveries.", note: "Perfect participle: one action completed before another." },
        { sentence: "Feeling exhausted, Ahmed sat down for a few minutes.", note: "Present participle giving a reason (because he felt…)." },
        { sentence: "Founded in 2015, the initiative now helps over a thousand families.", note: "Past participle with passive meaning (it was founded)." },
        { sentence: "Not knowing the address, the driver called Salma.", note: "Negative: not + participle." },
        { sentence: "Having been warned about the traffic, they left early.", note: "Perfect passive participle." },
        { sentence: "While waiting for the boxes, we prepared the delivery list.", note: "Conjunction + participle for clarity." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What problem does Salma find?", options: ["There are too many boxes.", "They are short of forty boxes.", "Volunteers didn't come.", "The supermarket closed."], correct: 1 },
      { question: "Why are there fewer boxes than expected?", options: ["Some were stolen.", "Donations fell.", "Three new families registered.", "The supermarket cancelled."], correct: 2 },
      { question: "How many volunteers does Salma suggest asking for?", options: ["Five", "Twenty", "Forty", "Three"], correct: 0 },
      { question: "Why do they need to deliver quickly?", options: ["The boxes might spoil.", "The van must be returned.", "It might rain.", "People shouldn't have to wait for their iftar."], correct: 3 },
    ],
    grammarExercises: [
      { question: "___ the report, she sent it to her manager.", options: ["Having finished", "Finished", "Having been finished", "To finish"], correct: 0 },
      { question: "___ in 1890, the building is one of the oldest in the street.", options: ["Building", "Having built", "Built", "Being building"], correct: 2 },
      { question: "___ what to say, he stayed silent.", options: ["Not knowing", "Knowing not", "Don't knowing", "Not known"], correct: 0 },
      { question: "Which sentence is correct?", options: ["Walking to work, the rain started.", "Walking to work, I got caught in the rain.", "Walked to work, I got caught in the rain.", "Having walking to work, I got wet."], correct: 1 },
      { question: "___ twice, the student finally passed the driving test.", options: ["Failing", "Having been failed", "Failed", "Having failed"], correct: 3 },
      { question: "___ by the noise, the baby started crying.", options: ["Woken", "Waking", "Having woken", "Woke"], correct: 0 },
    ],
    examQuestions: [
      { question: "The charity ___ food to more than 500 families every week.", options: ["recruits", "distributes", "allocates", "coordinates"], correct: 1 },
      { question: "___ all day, the volunteers were exhausted by sunset.", options: ["Worked", "Having worked", "Having been worked", "To work"], correct: 1 },
      { question: "Each ___ receives a card with their delivery time.", options: ["volunteer", "donation", "beneficiary", "initiative"], correct: 2 },
      { question: "___ by students, the project has grown every year.", options: ["Starting", "Having started", "To start", "Started"], correct: 3 },
      { question: "Her ___ planning meant nothing was forgotten.", options: ["meticulous", "exhausted", "allocated", "distributed"], correct: 0 },
      { question: "___ the money, they bought medicine for the clinic.", options: ["Having received", "Received", "Having been received", "Receive"], correct: 0 },
      { question: "We need someone to ___ the different teams so that they don't overlap.", options: ["donate", "coordinate", "exhaust", "unearth"], correct: 1 },
      { question: "Which sentence has a dangling participle (a mistake)?", options: ["Opening the door, Omar saw his old friend.", "Having eaten, we went for a walk.", "Opening the door, a cat ran into the house.", "Tired of waiting, Nour went home."], correct: 2 },
    ],
    homeworkQuestions: [
      { question: "'Logistics' refers to…", options: ["the detailed organisation of moving goods and people", "a type of donation", "a charity's name", "a kind of volunteer"], correct: 0 },
      { question: "___ his keys, Karim couldn't get into the flat.", options: ["To lose", "Lost", "Having lost", "Having been lost"], correct: 2 },
      { question: "The company ___ 20% of its profits to local charities.", options: ["recruits", "volunteers", "exhausts", "allocates"], correct: 3 },
      { question: "___ to the party, Laila bought a small gift.", options: ["Inviting", "Having invited", "Having been invited", "To invite"], correct: 2 },
    ],
    reading: {
      title: "Boxes Before Sunset",
      text:
        "Every year, during the last hour before sunset in Ramadan, the streets of Alexandria grow quieter as families gather at home for iftar. For a group of young volunteers in the Moharram Bek district, however, this is the busiest hour of the day. Racing against the clock, they deliver hundreds of food boxes to families who would otherwise struggle to put a meal on the table.\n\n" +
        "The initiative began in 2017 with just four friends. Having noticed that some elderly neighbours were eating very little during the holy month, Hassan Ali, then a second-year engineering student, decided to act. Using his own savings, he bought rice, lentils, oil and dates, and packed twenty boxes on his family's kitchen floor. Encouraged by the reaction, he posted a short message online asking whether anyone wanted to help. Within a week, more than thirty people had replied.\n\n" +
        "Today the project supports around 600 families each Ramadan. Funded entirely by donations from local people and small businesses, it relies on a team of more than a hundred volunteers, most of them students. The logistics are complicated. Having collected the donations, the team must buy goods in bulk, pack them in a borrowed warehouse and allocate each box to a family on a carefully checked list. Routes are planned so that every delivery arrives before the call to prayer.\n\n" +
        "Much of the project's success is credited to Farida Samir, a pharmacist who joined in its second year. Known among the volunteers for her meticulous record-keeping, she introduced a simple system for registering beneficiaries. Each family is visited before Ramadan, and its needs are noted: the number of children, any health problems, special dietary requirements. \"Treated as numbers, people feel ashamed,\" she explains. \"Treated as neighbours, they feel respected.\" Boxes are delivered quietly, without photographs, so that no family is embarrassed.\n\n" +
        "Not all of the challenges are practical. Working long hours while fasting, volunteers often reach the end of the day exhausted. Some years, rising prices have forced the team to reduce the contents of each box. Having faced these difficulties together, the volunteers say, has made the group feel almost like a family. Many former members, now working in Cairo or abroad, still send donations every year.\n\n" +
        "Asked what he has learned, Hassan pauses before answering. \"Having started with twenty boxes, I thought success meant reaching more people,\" he says. \"Now I think it means doing it in a way that protects people's dignity.\" Then, glancing at the clock, he picks up another box and heads for the door. There are still forty deliveries to make, and the sun is already low over the sea.",
      questions: [
        { question: "When is the busiest hour of the day for the volunteers?", options: ["Early morning", "The last hour before sunset", "Midnight", "Lunchtime"], correct: 1 },
        { question: "What made Hassan start the initiative?", options: ["A university project", "A request from a mosque", "Noticing that elderly neighbours were eating very little", "An advertisement online"], correct: 2 },
        { question: "How did Hassan pay for the first boxes?", options: ["With his own savings", "With a bank loan", "With money from his university", "With a government grant"], correct: 0 },
        { question: "How is the project funded today?", options: ["By a large international charity", "By the volunteers' salaries", "By selling food", "By donations from local people and small businesses"], correct: 3 },
        { question: "What is Farida known for?", options: ["Her cooking", "Her careful record-keeping", "Her speeches", "Her photography"], correct: 1 },
        { question: "Why are boxes delivered without photographs?", options: ["Cameras are not allowed.", "To protect families from embarrassment", "To save time", "Because volunteers are shy"], correct: 1 },
        { question: "In paragraph 5, 'reduce the contents' means…", options: ["put more items in each box", "deliver fewer boxes", "put fewer items in each box", "change the box size"], correct: 2 },
        { question: "Which sentence from the text begins with a past participle clause?", options: ["Funded entirely by donations from local people and small businesses, it relies on…", "Every year, during the last hour before sunset…", "Today the project supports around 600 families…", "There are still forty deliveries to make."], correct: 0 },
        { question: "How has Hassan's idea of success changed?", options: ["He now thinks only numbers matter.", "He wants to expand to Cairo.", "He thinks the project should stop.", "He now values protecting people's dignity."], correct: 3 },
        { question: "What is the writer's attitude towards the volunteers?", options: ["Critical", "Admiring", "Neutral and uninterested", "Suspicious"], correct: 1 },
      ],
    },
    listening: {
      transcript:
        "Hello, everyone, and thank you for coming. Having looked at last year's feedback, we've made a few changes to tonight's plan. First, after collecting your boxes from the warehouse, please check the label against your list before leaving. Last year, several boxes, delivered to the wrong building, had to be collected again. Second, not knowing the area well, some new volunteers got lost, so tonight every new volunteer will be paired with someone experienced. Finally, having finished your deliveries, please send a short message to Farida so that she can update the records. Let's make it a smooth evening. Thank you!",
      questions: [
        { question: "Why have changes been made to tonight's plan?", options: ["Because of the weather", "Because of last year's feedback", "Because there are fewer boxes", "Because Farida asked for them"], correct: 1 },
        { question: "What should volunteers do before leaving the warehouse?", options: ["Check the label against their list", "Call each family", "Pack extra boxes", "Take a photo"], correct: 0 },
        { question: "What went wrong last year?", options: ["Volunteers arrived late.", "The food was spoiled.", "Some boxes were delivered to the wrong building.", "The warehouse was locked."], correct: 2 },
        { question: "How will new volunteers be helped tonight?", options: ["They will get maps.", "They will stay at the warehouse.", "They will drive cars.", "They will be paired with experienced volunteers."], correct: 3 },
        { question: "What should volunteers do after finishing their deliveries?", options: ["Return to the warehouse", "Message Farida", "Go home immediately", "Write a report"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "Have you ever volunteered? What did you learn from it?", modelAnswer: "Yes, having helped at a Ramadan food drive, I learned how much organisation goes into charity work. It also made me more patient and grateful.", emoji: "🤝" },
      { question: "How can charities protect the dignity of the people they help?", modelAnswer: "They can deliver help quietly and avoid taking photos without permission. Treated with respect, people are more likely to accept support.", emoji: "🕊️" },
      { question: "Should students be required to do volunteer work as part of their education?", modelAnswer: "I think it could be useful, but forced volunteering loses its meaning. Having chosen to help freely, people usually feel more committed.", emoji: "🎓" },
    ],
    writingPrompt:
      "Write a short article (180–220 words) for a school or community website describing a charity or volunteering project. Use at least six participle clauses, including perfect participles (Having…) and past participles (Founded in…).",
    speakingPrompt:
      "Describe a busy day you remember well, in about two minutes. Link the events using participle clauses such as 'Having woken up late…', 'Feeling nervous…' and 'After finishing…'.",
  },
  "c1-8": {
    levelId: "c1",
    levelLabel: "C1 Advanced",
    lessonNumber: 8,
    title: "You needn't have…",
    description:
      "Use past modal forms (needn't have, didn't need to, should have, could have, might have, ought to have) to speculate about the past, criticise actions and express regret or annoyance.",
    vocabulary: [
      { word: "hindsight", meaning: "understanding a situation only after it has happened", example: "With hindsight, we should have left much earlier.", emoji: "🔙", arabic: "الإدراك المتأخّر / بعد فوات الأوان" },
      { word: "in retrospect", meaning: "when you think about a past event now", example: "In retrospect, choosing the cheapest hotel was a mistake.", emoji: "🪞", arabic: "عند النظر إلى الوراء" },
      { word: "reckless", meaning: "doing something dangerous without thinking about the results", example: "Driving that fast on the desert road was reckless.", emoji: "🏎️", arabic: "متهوّر" },
      { word: "precaution", meaning: "an action taken to prevent something bad from happening", example: "As a precaution, we packed extra water and a first-aid kit.", emoji: "🧯", arabic: "احتياط / إجراء وقائي" },
      { word: "foresee", meaning: "to know that something will happen before it does", example: "Nobody could have foreseen the sandstorm.", emoji: "🔮", arabic: "يتوقّع / يتنبّأ" },
      { word: "oversight", meaning: "a mistake caused by not noticing or doing something", example: "Forgetting to book the return tickets was a serious oversight.", emoji: "🙈", arabic: "سهو / إغفال" },
      { word: "overreact", meaning: "to react too strongly to something", example: "I think I overreacted when the taxi was five minutes late.", emoji: "😡", arabic: "يبالغ في ردّ الفعل" },
      { word: "unnecessary", meaning: "not needed", example: "Bringing three coats was completely unnecessary in August.", emoji: "🚫", arabic: "غير ضروري" },
      { word: "blame", meaning: "to say or think that someone is responsible for something bad", example: "Don't blame the driver; the map was wrong.", emoji: "👉", arabic: "يلوم" },
      { word: "rash", meaning: "done too quickly without careful thought", example: "Quitting your job after one bad day would be a rash decision.", emoji: "⚡", arabic: "متسرّع" },
      { word: "let someone down", meaning: "to disappoint someone by not doing what they expected", example: "I'm sorry I let you down by missing the meeting.", emoji: "😞", arabic: "يخذل شخصًا" },
      { word: "a narrow escape", meaning: "a situation in which you only just avoid danger", example: "When the tyre burst near the cliff, it was a narrow escape.", emoji: "😮‍💨", arabic: "نجاة بأعجوبة" },
    ],
    dialogue: [
      { speaker: "Mariam", text: "Karim, you needn't have bought all this food! Mum had already cooked for twenty people." },
      { speaker: "Karim", text: "Seriously? You might have told me! I spent half the afternoon in the market." },
      { speaker: "Mariam", text: "I'm sorry. I should have sent you a message, but I was busy decorating." },
      { speaker: "Karim", text: "Never mind. Where's Grandma? She was supposed to arrive at six." },
      { speaker: "Mariam", text: "Uncle Hassan's bringing her. They must have got stuck in traffic on the Corniche." },
      { speaker: "Karim", text: "Or he could have taken the wrong road again. He never uses the map." },
      { speaker: "Mariam", text: "Don't be unfair. He can't have got lost; he's lived here for forty years." },
      { speaker: "Karim", text: "True. By the way, didn't you need to book the hall in advance?" },
      { speaker: "Mariam", text: "No, I didn't need to. The owner is Dad's friend, so he kept it free for us." },
      { speaker: "Karim", text: "Lucky. Last year we ought to have booked a month early, and we ended up in the garden." },
      { speaker: "Mariam", text: "In retrospect, the garden was lovely. It could have been much worse." },
      { speaker: "Karim", text: "Look, there they are! Grandma's wearing the scarf you gave her." },
      { speaker: "Mariam", text: "Quick, turn off the lights. We shouldn't have left the music on; it might ruin the surprise!" },
    ],
    grammar: {
      title: "Past modals for speculation and criticism",
      explanation:
        "Modal + have + past participle lets us comment on the past. Should have / ought to have express criticism or regret about something that did not happen: 'You should have called me.' Shouldn't have criticises something that did happen. Could have shows a past possibility that did not happen ('It could have been worse') or an unused ability or option ('You could have asked'). Might have and could have can also express annoyance: 'You might have told me!' Must have, can't have and may/might have are used for deductions about the past. Note the difference between needn't have and didn't need to. Needn't have + past participle means you did something that was not necessary: 'You needn't have cooked' (you cooked). Didn't need to + infinitive usually means it was not necessary, so you probably didn't do it. A common mistake is using the past simple after these modals: say 'should have gone', not 'should have went'.",
      examples: [
        { sentence: "You needn't have bought flowers; we already had plenty.", note: "needn't have: you did it, but it wasn't necessary." },
        { sentence: "I didn't need to take a taxi because Omar drove me.", note: "didn't need to: not necessary, so I didn't do it." },
        { sentence: "We should have checked the weather before driving to Siwa.", note: "should have: criticism or regret about the past." },
        { sentence: "You might have warned me that the road was closed!", note: "might have: annoyance at something someone didn't do." },
        { sentence: "The accident could have been much more serious.", note: "could have: a possibility that didn't happen." },
        { sentence: "He shouldn't have spoken to his manager like that.", note: "shouldn't have: criticism of something that did happen." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "Why does Mariam say 'You needn't have bought all this food'?", options: ["The food was too expensive.", "Their mother had already cooked enough.", "Karim bought the wrong food.", "The party was cancelled."], correct: 1 },
      { question: "Why is Karim annoyed?", options: ["Grandma is late.", "Mariam didn't tell him and he wasted time at the market.", "The hall was booked.", "The music was too loud."], correct: 1 },
      { question: "Why does Mariam think Uncle Hassan can't have got lost?", options: ["He has a new map.", "He is a taxi driver.", "He has lived in the city for forty years.", "Grandma knows the way."], correct: 2 },
      { question: "What kind of event are they preparing?", options: ["A wedding", "A business meeting", "A school trip", "A surprise party for Grandma"], correct: 3 },
    ],
    grammarExercises: [
      { question: "You ___ brought a present. It's very kind, but it wasn't necessary!", options: ["needn't have", "didn't need to", "mustn't have", "shouldn't"], correct: 0 },
      { question: "The museum was free, so we ___ pay anything.", options: ["needn't have", "didn't need to", "shouldn't have", "might have"], correct: 1 },
      { question: "I failed the exam. I ___ harder.", options: ["must have studied", "could study", "should have studied", "needn't have studied"], correct: 2 },
      { question: "You ___ me you were coming! I'd have cooked something.", options: ["might have told", "must have told", "can't have told", "needn't have told"], correct: 0 },
      { question: "Choose the correct sentence.", options: ["He should have went home earlier.", "He should had gone home earlier.", "He should gone home earlier.", "He should have gone home earlier."], correct: 3 },
      { question: "That was dangerous! You ___ killed!", options: ["must have been", "could have been", "needn't have been", "should have been"], correct: 1 },
    ],
    examQuestions: [
      { question: "With ___, I can see that I made the wrong choice.", options: ["oversight", "precaution", "hindsight", "foresight of"], correct: 2 },
      { question: "Forgetting her passport was a serious ___.", options: ["oversight", "hindsight", "escape", "precaution"], correct: 0 },
      { question: "You ___ worried. Everything went perfectly.", options: ["didn't need", "needn't have", "mustn't have", "couldn't"], correct: 1 },
      { question: "Taking a boat out in that storm was completely ___.", options: ["unnecessary of", "foreseen", "reckless", "retrospect"], correct: 2 },
      { question: "We ___ the tickets online; it would have been cheaper.", options: ["ought to have bought", "needn't have bought", "must have bought", "can't have bought"], correct: 0 },
      { question: "As a ___, the school closed early because of the storm warning.", options: ["blame", "precaution", "rash", "hindsight"], correct: 1 },
      { question: "I'm sorry I ___. I promised to help and then I forgot.", options: ["let you down", "blamed you", "overreacted you", "foresaw you"], correct: 0 },
      { question: "Nobody could have ___ how popular the event would be.", options: ["foreseen", "overreacted", "blamed", "reckless"], correct: 0 },
    ],
    homeworkQuestions: [
      { question: "'A narrow escape' means…", options: ["a small door", "only just avoiding danger", "a short holiday", "running quickly"], correct: 1 },
      { question: "I took an umbrella, but it didn't rain. I ___ taken it.", options: ["needn't have", "didn't need to", "should have", "must have"], correct: 0 },
      { question: "She ___ so angry. It was only a small mistake.", options: ["must have been", "needn't be", "shouldn't have been", "couldn't be"], correct: 2 },
      { question: "A 'rash' decision is one that is…", options: ["carefully planned", "very expensive", "made by a group", "made too quickly without thought"], correct: 3 },
    ],
    reading: {
      title: "Lessons from a Desert Weekend",
      text:
        "Looking back, Youssef Tarek admits that the trip should never have started the way it did. It was meant to be a relaxing weekend in the Fayoum desert with three friends from work: a night of camping near the Valley of the Whales, some stargazing and a quiet drive home on Saturday. Instead, it became the story the group still tells whenever anyone suggests an adventure.\n\n" +
        "The first mistake, he says, was the timing. They left Alexandria at two in the afternoon on a Friday, when every road out of the city was crowded. \"We ought to have left at dawn,\" Youssef says. \"Everyone told us to, but we thought we knew better.\" By the time they reached the edge of the desert, the sun was already setting, and they had to drive the final stretch along a sandy track in the dark. In retrospect, that was reckless. Their small car was never designed for off-road driving, and they could easily have got stuck or lost.\n\n" +
        "The second mistake was packing. Mariam, the most cautious member of the group, had brought enough water for three days, a first-aid kit and a spare phone battery. The others laughed at her. \"You needn't have brought half the pharmacy,\" Omar joked. Twelve hours later, nobody was laughing. When Omar cut his hand while setting up the tent, it was Mariam's kit that saved the day, and when the car's battery died, her spare power bank was the only way to call for help.\n\n" +
        "Help came in the form of a local guide, Abdallah, who arrived with a jeep two hours after their call. He was polite but direct. \"You shouldn't have come without a guide,\" he told them. \"People who know the desert well still don't drive here at night.\" He pointed out, gently, that they might have been in serious trouble if their phones had had no signal. The group listened in embarrassed silence. Nobody could argue with him.\n\n" +
        "Strangely, the rest of the weekend was wonderful. Abdallah invited them to his family's camp, where they ate freshly baked bread and watched one of the clearest night skies they had ever seen. The next morning, he showed them fossils of ancient whales lying in the sand, millions of years old. \"We didn't need to pay for a tour after all,\" Youssef laughs, \"because Abdallah refused to take any money.\"\n\n" +
        "The friends now travel more carefully. They plan routes, leave early and always hire a guide in unfamiliar places. Youssef has also learned not to mock anyone for taking precautions. \"It could have been a disaster,\" he says. \"We were lucky, and luck isn't a plan. The person we should have listened to from the beginning was Mariam.\"",
      questions: [
        { question: "Where were the friends going?", options: ["Siwa", "The Fayoum desert", "Marsa Matrouh", "Aswan"], correct: 1 },
        { question: "Why does Youssef think they ought to have left at dawn?", options: ["To see the sunrise", "To avoid the heat only", "To avoid traffic and arrive before dark", "Because the guide asked them to"], correct: 2 },
        { question: "Why was driving the final stretch 'reckless'?", options: ["They drove a small car on a sandy track in the dark.", "They had no fuel.", "The road was closed.", "They were driving too slowly."], correct: 0 },
        { question: "What did Omar mean by 'You needn't have brought half the pharmacy'?", options: ["Mariam forgot the medicine.", "Mariam bought medicine for him.", "The pharmacy was closed.", "Mariam had packed more than was necessary."], correct: 3 },
        { question: "How did Mariam's preparation help the group?", options: ["She knew the route.", "Her first-aid kit and power bank were used in emergencies.", "She drove the car.", "She paid the guide."], correct: 1 },
        { question: "What did Abdallah criticise?", options: ["Coming without a guide and driving at night", "Their choice of food", "Their tent", "Bringing too much water"], correct: 0 },
        { question: "In paragraph 4, 'direct' is closest in meaning to…", options: ["rude and angry", "slow and careful", "honest and clear", "confused"], correct: 2 },
        { question: "Why didn't the friends need to pay for a tour?", options: ["The tour was cancelled.", "They had already paid online.", "They didn't see anything.", "Abdallah refused to take any money."], correct: 3 },
        { question: "What does Youssef mean by 'luck isn't a plan'?", options: ["They should rely on luck more.", "Being lucky once doesn't replace proper preparation.", "Planning is pointless.", "They were unlucky."], correct: 1 },
        { question: "What is the main purpose of the text?", options: ["To advertise desert tours in Fayoum", "To describe whale fossils scientifically", "To share lessons learned from mistakes on a trip", "To criticise Egyptian roads"], correct: 2 },
      ],
    },
    listening: {
      transcript:
        "Hi Nour, it's Ahmed. Listen, I'm at the conference centre, and it turns out I needn't have rushed. The session doesn't start until eleven, not nine. You might have mentioned that the timetable had changed! Anyway, I've printed the handouts, although I didn't need to print the slides, because they're projecting them. I should have checked the email more carefully, I suppose. One more thing: the hall is much smaller than we thought, so we ought to have asked for a bigger room. It could have been worse, though; at least the projector works. See you soon.",
      questions: [
        { question: "Why does Ahmed say he needn't have rushed?", options: ["The conference was cancelled.", "The session starts at eleven, not nine.", "Nour is late.", "He forgot the handouts."], correct: 1 },
        { question: "What does 'You might have mentioned…' show about Ahmed?", options: ["He is grateful.", "He is slightly annoyed.", "He is worried about Nour.", "He is confused about the place."], correct: 1 },
        { question: "What didn't Ahmed need to print?", options: ["The handouts", "The timetable", "The slides", "The emails"], correct: 2 },
        { question: "What does Ahmed think they ought to have done?", options: ["Asked for a bigger room", "Arrived later", "Brought a projector", "Printed more handouts"], correct: 0 },
        { question: "What positive thing does Ahmed mention at the end?", options: ["The room is large.", "Nour is on time.", "The session is shorter.", "The projector works."], correct: 3 },
      ],
    },
    discussionQuestions: [
      { question: "Describe a decision you regret. What should you have done differently?", modelAnswer: "I chose a university course just because my friends did. In hindsight, I should have followed my own interests and spoken to a careers adviser first.", emoji: "🧭" },
      { question: "Is it useful to think about what we could have done differently, or does it only make us feel bad?", modelAnswer: "I think it's useful if we learn from it. However, spending too long on what might have happened can make people anxious and stuck in the past.", emoji: "🤔" },
      { question: "Tell a story about a time when someone did something that turned out to be unnecessary.", modelAnswer: "My father once queued for hours to pay a bill. He needn't have gone at all, because he could have paid it online in two minutes.", emoji: "⌛" },
    ],
    writingPrompt:
      "Write a reflective paragraph or blog post (170–200 words) about a trip, event or project that went wrong. Use at least six past modals, including needn't have, didn't need to, should have, might have and could have.",
    speakingPrompt:
      "With a partner, discuss a famous mistake or a problem in your city for two minutes. Say what people should have done, what could have happened and what needn't have happened.",
  },
  "c1-9": {
    levelId: "c1",
    levelLabel: "C1 Advanced",
    lessonNumber: 9,
    title: "Holding a text together",
    description:
      "Make your writing and speaking flow by using cohesive devices: reference words (this, these, such, the former, the latter), substitution (one, do so, so), ellipsis and a range of linking expressions.",
    vocabulary: [
      { word: "coherent", meaning: "clear, logical and easy to follow", example: "Her essay was well organised and completely coherent.", emoji: "🧩", arabic: "مترابط / متماسك منطقيًا" },
      { word: "the former", meaning: "the first of two people or things just mentioned", example: "Egypt has two main water sources, the Nile and groundwater; the former is far more important.", emoji: "1️⃣", arabic: "الأول (من اثنين ذُكرا)" },
      { word: "the latter", meaning: "the second of two people or things just mentioned", example: "We could take the train or the bus, but the latter is cheaper.", emoji: "2️⃣", arabic: "الأخير / الثاني (من اثنين ذُكرا)" },
      { word: "furthermore", meaning: "in addition; used to add a further point", example: "The plan is cheap; furthermore, it is easy to put into practice.", emoji: "➕", arabic: "علاوة على ذلك" },
      { word: "conversely", meaning: "in an opposite way; used to introduce an opposite idea", example: "Some farmers use too much water; conversely, others cannot get enough.", emoji: "🔄", arabic: "على العكس من ذلك" },
      { word: "likewise", meaning: "in the same way; also", example: "Households must reduce their water use, and factories should do likewise.", emoji: "🟰", arabic: "بالمثل" },
      { word: "thereby", meaning: "as a result of this action", example: "The farm switched to drip irrigation, thereby cutting its water use by a third.", emoji: "➡️", arabic: "وبذلك" },
      { word: "in turn", meaning: "as a result of something in a series of events", example: "Higher temperatures increase evaporation, which in turn reduces water levels.", emoji: "🔗", arabic: "بدوره" },
      { word: "scarcity", meaning: "a situation in which there is not enough of something", example: "Water scarcity is one of the biggest challenges facing the region.", emoji: "🏜️", arabic: "ندرة / شُحّ" },
      { word: "conservation", meaning: "the protection of natural resources from being wasted or damaged", example: "Water conservation should be taught in every school.", emoji: "💧", arabic: "الحفاظ على الموارد / الترشيد" },
      { word: "irrigation", meaning: "the supply of water to land or crops through channels or pipes", example: "Traditional flood irrigation wastes a great deal of water.", emoji: "🌾", arabic: "ريّ" },
      { word: "notably", meaning: "especially; used to introduce an important example", example: "Several crops, notably rice and sugar cane, need large amounts of water.", emoji: "⭐", arabic: "ولا سيّما / خاصةً" },
    ],
    dialogue: [
      { speaker: "Farida", text: "Omar, I read your report on water use. It has some excellent ideas, but it doesn't flow very well." },
      { speaker: "Omar", text: "What do you mean? I covered everything on the list." },
      { speaker: "Farida", text: "You did, but each sentence repeats the same nouns. Look: 'Farmers use flood irrigation. Flood irrigation wastes water. Wasting water is a problem.'" },
      { speaker: "Omar", text: "Ah, I see. So I should say: 'Farmers use flood irrigation, which wastes water. This is a serious problem'?" },
      { speaker: "Farida", text: "Exactly. 'This' refers back to the whole idea, so you don't need to repeat it." },
      { speaker: "Omar", text: "What about where I compare drip irrigation and sprinklers?" },
      { speaker: "Farida", text: "You could use 'the former' and 'the latter'. For example: 'The former saves more water, while the latter is cheaper to install.'" },
      { speaker: "Omar", text: "That sounds much more professional. Should I add more linking words too?" },
      { speaker: "Farida", text: "Yes, but don't overdo it. One 'furthermore' per paragraph is enough. Some writers put one in every sentence." },
      { speaker: "Omar", text: "I think I'm one of those writers! And if I want to avoid repeating a verb?" },
      { speaker: "Farida", text: "Use 'do so'. 'Some farmers have switched to drip irrigation, and more are expected to do so.'" },
      { speaker: "Omar", text: "Great. I'll revise it tonight. Do you think the conclusion is clear?" },
      { speaker: "Farida", text: "I think so, but read it aloud. If it sounds natural, it probably is." },
    ],
    grammar: {
      title: "Cohesion: reference, substitution, ellipsis and linking",
      explanation:
        "Cohesion is what connects sentences into a smooth text. Reference uses pronouns and determiners to point back to earlier ideas: it, they, this, that, these, those, such (+ noun), the former / the latter. 'This' or 'this + noun' ('this problem') often refers to a whole previous idea. Substitution replaces words to avoid repetition: one/ones for nouns ('a new one'), do/do so for verb phrases ('more farmers will do so'), and so/not for clauses ('I think so', 'I hope not'). Ellipsis leaves out words that are clear from context ('Some agreed; others didn't'). Linking words show relationships: addition (furthermore, moreover), contrast (however, conversely, nevertheless), result (consequently, thereby, in turn) and similarity (likewise, similarly). Common mistakes are unclear reference (when 'it' could mean two things), using 'this' without a clear antecedent, and overusing linkers such as 'moreover' in every sentence.",
      examples: [
        { sentence: "Rice needs a lot of water. This makes it a difficult crop to grow in dry regions.", note: "'This' refers to the whole previous idea." },
        { sentence: "We considered solar and wind power; the latter proved too expensive.", note: "the latter = wind power (the second item)." },
        { sentence: "I wanted a quiet room, but the only one available faced the street.", note: "Substitution: one = room." },
        { sentence: "Some families have reduced their water use, and others are trying to do so.", note: "do so = reduce their water use." },
        { sentence: "Will the new law work? Experts think so, but many farmers hope not.", note: "so/not replace whole clauses." },
        { sentence: "Some students finished the project on time; others didn't.", note: "Ellipsis: 'didn't (finish the project on time)'." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What is Farida's main criticism of Omar's report?", options: ["It has no good ideas.", "It doesn't flow well and repeats nouns.", "It is too short.", "It has spelling mistakes."], correct: 1 },
      { question: "What does Farida suggest for comparing drip irrigation and sprinklers?", options: ["Using 'the former' and 'the latter'", "Writing two separate reports", "Adding a table", "Using 'furthermore'"], correct: 0 },
      { question: "What warning does Farida give about linking words?", options: ["Never use them.", "Only use them in conclusions.", "Use them in every sentence.", "Don't overuse them."], correct: 3 },
      { question: "What does Farida advise Omar to do with his conclusion?", options: ["Delete it", "Make it longer", "Read it aloud", "Ask the manager"], correct: 2 },
    ],
    grammarExercises: [
      { question: "We could stay in a hotel or rent a flat. ___ would give us more space.", options: ["The latter", "The latest", "The last one of", "Latterly"], correct: 0 },
      { question: "Many companies have reduced plastic use, and more are expected to ___.", options: ["do it so", "make so", "do so", "so do it"], correct: 2 },
      { question: "'Will it rain tomorrow?' 'I hope ___.'", options: ["no", "not", "don't", "so not"], correct: 1 },
      { question: "Prices rose sharply. ___ led to protests from shop owners.", options: ["These", "Such", "It's", "This"], correct: 3 },
      { question: "I don't like this jacket. Do you have a cheaper ___?", options: ["it", "one", "ones", "so"], correct: 1 },
      { question: "Some of the students passed the exam; others ___.", options: ["didn't", "weren't", "hadn't it", "not did"], correct: 0 },
    ],
    examQuestions: [
      { question: "Water ___ is a growing problem in many dry countries.", options: ["irrigation", "scarcity", "conservation", "coherence"], correct: 1 },
      { question: "The factory installed new filters, ___ reducing pollution by 40%.", options: ["thereby", "likewise", "conversely", "notably"], correct: 0 },
      { question: "Alexandria and Cairo are both large cities; ___ is on the coast.", options: ["the latter", "the former", "the one", "this"], correct: 1 },
      { question: "Men in the survey wanted shorter hours; women, ___, wanted more flexible ones.", options: ["thereby", "furthermore", "likewise", "conversely"], correct: 3 },
      { question: "Several cities, ___ Alexandria and Port Said, are at risk from rising sea levels.", options: ["notably", "conversely", "thereby", "the latter"], correct: 0 },
      { question: "Her argument was clear and ___ from start to finish.", options: ["scarce", "notable", "coherent", "former"], correct: 2 },
      { question: "Less rain means lower river levels, which ___ affects farming.", options: ["in turn", "the former", "likewise", "so"], correct: 0 },
      { question: "Teachers must arrive by eight, and students must ___.", options: ["do likewise", "do conversely", "thereby", "do furthermore"], correct: 0 },
    ],
    homeworkQuestions: [
      { question: "'Conservation' of water means…", options: ["wasting it", "selling it", "protecting it and not wasting it", "measuring it"], correct: 2 },
      { question: "'Is the shop open on Fridays?' 'I think ___.'", options: ["it", "that", "yes", "so"], correct: 3 },
      { question: "Which word adds another point?", options: ["conversely", "furthermore", "thereby", "the former"], correct: 1 },
      { question: "The old system was slow. ___ problem was finally solved last year.", options: ["This", "These", "Such a", "It"], correct: 0 },
    ],
    reading: {
      title: "Every Drop Counts",
      text:
        "For thousands of years, life in Egypt has depended on a single river. The Nile supplies the overwhelming majority of the country's fresh water, and almost all of its population lives within a few kilometres of its banks or along its delta. This dependence has shaped Egyptian history, culture and agriculture. Today, however, it also presents one of the country's most serious challenges, as a growing population and a warming climate place increasing pressure on a limited supply.\n\n" +
        "The problem is not simply one of quantity; it is also one of use. Agriculture accounts for by far the largest share of water consumption, and much of this is lost through traditional flood irrigation. In this method, fields are covered with water that then evaporates or soaks deep into the ground. Such losses are particularly high in summer, when temperatures are at their peak. Furthermore, certain crops, notably rice and sugar cane, require far more water than others. Growing them in large quantities therefore puts additional strain on the system.\n\n" +
        "Two alternatives to flood irrigation have received particular attention: drip irrigation and sprinkler systems. The former delivers water directly to the roots of plants through narrow pipes, while the latter sprays it over the crops like rain. Both reduce waste, but the former is generally considered more efficient, especially in hot, windy conditions. Its main drawback is cost, since many small farmers cannot afford the initial investment. Government support schemes and cooperative purchasing have helped some to do so, yet adoption remains uneven.\n\n" +
        "Cities face difficulties of their own. Old pipe networks lose significant amounts of water through leaks before it reaches homes. Households, too, often use more than they need, washing cars with hoses or leaving taps running. Conversely, some newer neighbourhoods have introduced water-saving fittings and smart meters, thereby making residents more aware of their consumption. These measures, in turn, have encouraged people to change their habits.\n\n" +
        "Experts also point to the potential of non-traditional sources. Desalination plants along the Mediterranean and Red Sea coasts are already supplying some coastal towns, and treated wastewater is increasingly being used to irrigate trees and non-food crops. Neither is a complete solution. The former requires large amounts of energy; the latter must be carefully monitored to protect public health. Nevertheless, both are likely to play a growing role.\n\n" +
        "What emerges from all of this is that no single measure will be enough. Saving water requires action at every level, from government planning to individual habits. Farmers who switch to modern irrigation, engineers who repair leaking pipes and families who simply turn off the tap while brushing their teeth all contribute to the same goal. Likewise, schools have an important role in teaching the next generation that, in a country so dependent on one river, every drop really does count.",
      questions: [
        { question: "According to the text, what has Egypt depended on for thousands of years?", options: ["Rain", "The Nile", "Groundwater", "Desalination"], correct: 1 },
        { question: "In paragraph 1, what does 'This dependence' refer to?", options: ["Egypt's dependence on the Nile", "The growing population", "The warming climate", "Egyptian culture"], correct: 0 },
        { question: "Why is flood irrigation wasteful?", options: ["It uses salty water.", "It is too expensive.", "Water evaporates or soaks deep into the ground.", "It damages the pipes."], correct: 2 },
        { question: "In paragraph 3, what does 'the former' refer to?", options: ["Sprinkler systems", "Flood irrigation", "Rice", "Drip irrigation"], correct: 3 },
        { question: "What is the main drawback of drip irrigation?", options: ["It wastes water.", "It doesn't work in hot weather.", "The initial cost is high for small farmers.", "It damages crops."], correct: 2 },
        { question: "In paragraph 3, what does 'to do so' replace?", options: ["to grow rice", "to invest in drip irrigation", "to receive attention", "to use flood irrigation"], correct: 1 },
        { question: "What effect have smart meters had in some neighbourhoods?", options: ["They have made residents more aware of their water use.", "They have increased water prices.", "They have caused more leaks.", "They have replaced old pipes."], correct: 0 },
        { question: "What is a problem with desalination, according to the text?", options: ["It must be monitored for health reasons.", "It only works in the desert.", "It requires large amounts of energy.", "It is banned in Egypt."], correct: 2 },
        { question: "What is the writer's main conclusion?", options: ["Desalination will solve the problem.", "Farmers are responsible for all waste.", "Cities waste more than farms.", "Action is needed at every level, not just one."], correct: 3 },
        { question: "What is the main purpose of the text?", options: ["To entertain readers with a story", "To inform readers about water challenges and possible solutions", "To advertise irrigation equipment", "To criticise farmers"], correct: 1 },
      ],
    },
    listening: {
      transcript:
        "Good afternoon. Today I'd like to compare two ways of reducing water waste in homes. The first is fixing leaks; the second is installing water-saving taps and showerheads. The former costs almost nothing, yet many families ignore it. A single dripping tap can waste thousands of litres a year. The latter requires some investment; however, it usually pays for itself within a year or two through lower bills. Some families have already made both changes, and we hope many more will do so. Finally, a simple habit, such as turning off the tap while washing dishes, can save just as much. Thank you.",
      questions: [
        { question: "How many ways of reducing water waste does the speaker compare?", options: ["One", "Two", "Three", "Four"], correct: 1 },
        { question: "What does 'the former' refer to?", options: ["Installing water-saving taps", "Washing dishes", "Fixing leaks", "Paying bills"], correct: 2 },
        { question: "What is said about water-saving taps and showerheads?", options: ["They usually pay for themselves within a year or two.", "They are free.", "They waste more water.", "They are hard to find."], correct: 0 },
        { question: "What does 'do so' replace in the talk?", options: ["pay their bills", "waste water", "wash dishes", "make both changes"], correct: 3 },
        { question: "What simple habit does the speaker mention?", options: ["Using a dishwasher", "Turning off the tap while washing dishes", "Showering every two days", "Buying bottled water"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "What could families in your city do to save water?", modelAnswer: "They could fix leaking taps and avoid washing cars with hoses. The former costs very little, while the latter saves a surprising amount of water.", emoji: "🚿" },
      { question: "Which is more important for saving water: government action or individual habits?", modelAnswer: "Both are essential. Government projects make large changes possible; individual habits, in turn, decide whether those changes really work.", emoji: "🏛️" },
      { question: "What makes a text easy or difficult to follow, in your experience?", modelAnswer: "A text is easy to follow when ideas are clearly connected and each paragraph builds on the previous one. Conversely, repeated words and unclear pronouns make it confusing.", emoji: "📖" },
    ],
    writingPrompt:
      "Write a short report (180–220 words) on an environmental problem in your city and possible solutions. Use reference words (this, such, the former, the latter), substitution (do so, one) and at least four different linking expressions.",
    speakingPrompt:
      "Give a two-minute talk comparing two solutions to a local problem, such as traffic or rubbish. Use 'the former' and 'the latter', 'this means that…' and linkers like 'furthermore' and 'conversely'.",
  },
  "c1-10": {
    levelId: "c1",
    levelLabel: "C1 Advanced",
    lessonNumber: 10,
    title: "Arguably, it seems",
    description:
      "Express your position precisely in discussions and essays by using hedging (it seems, tend to, may, to some extent) and stance adverbs (arguably, admittedly, undeniably, presumably) to show how certain you are.",
    vocabulary: [
      { word: "arguably", meaning: "used to say that something can be supported with good reasons, though not everyone may agree", example: "Social media is arguably the biggest change in communication since the telephone.", emoji: "⚖️", arabic: "يمكن القول إنّ / على الأرجح" },
      { word: "admittedly", meaning: "used to accept that something is true, often before making a contrasting point", example: "Admittedly, the app is useful, but it takes up far too much of my time.", emoji: "🙋", arabic: "لا بدّ من الاعتراف بأنّ" },
      { word: "presumably", meaning: "used to say that you think something is probably true", example: "Presumably the meeting has been cancelled, since nobody is here.", emoji: "🤔", arabic: "يُفترض أنّ / على الأغلب" },
      { word: "undeniably", meaning: "in a way that is certainly true and cannot be questioned", example: "Smartphones have undeniably changed the way we learn.", emoji: "💯", arabic: "بلا شك / ممّا لا يمكن إنكاره" },
      { word: "to some extent", meaning: "partly, but not completely", example: "I agree with the article to some extent, but its conclusions are too strong.", emoji: "🌓", arabic: "إلى حدٍّ ما" },
      { word: "tend to", meaning: "to usually do something or be likely to happen", example: "Teenagers tend to spend more time online at weekends.", emoji: "📈", arabic: "يميل إلى" },
      { word: "plausible", meaning: "seeming likely to be true or reasonable", example: "Her explanation for the results sounded plausible.", emoji: "👍", arabic: "معقول / قابل للتصديق" },
      { word: "correlation", meaning: "a connection between two things in which one changes when the other changes", example: "There is a correlation between screen time and poor sleep, but that does not prove one causes the other.", emoji: "📉", arabic: "ارتباط / علاقة ترابطية" },
      { word: "overstate", meaning: "to describe something as larger or more important than it really is", example: "The newspaper overstated the dangers of the new game.", emoji: "📢", arabic: "يبالغ في" },
      { word: "nuance", meaning: "a very small difference in meaning, feeling or opinion", example: "Good writers understand the nuances of an argument.", emoji: "🎨", arabic: "فارق دقيق" },
      { word: "sweeping generalisation", meaning: "a statement that is too general and ignores important exceptions", example: "Saying that all young people are addicted to their phones is a sweeping generalisation.", emoji: "🧹", arabic: "تعميم شامل / مبالغ فيه" },
      { word: "inconclusive", meaning: "not leading to a clear decision or result", example: "The results of the study were inconclusive, so more research is needed.", emoji: "❓", arabic: "غير حاسم" },
    ],
    dialogue: [
      { speaker: "Laila", text: "Did you read that article saying social media is destroying teenagers' brains?" },
      { speaker: "Youssef", text: "I did. Admittedly, there are some real concerns, but I think the headline overstates the problem." },
      { speaker: "Laila", text: "Really? It seems pretty clear to me that my younger brother can't concentrate any more." },
      { speaker: "Youssef", text: "That may be true, but one example doesn't prove anything. Arguably, he's just fourteen and bored with school!" },
      { speaker: "Laila", text: "Fair enough. But the article quoted a study showing a link between screen time and anxiety." },
      { speaker: "Youssef", text: "A correlation, presumably. It doesn't necessarily mean that one causes the other." },
      { speaker: "Laila", text: "Hmm. I suppose anxious teenagers might tend to spend more time online, rather than the opposite." },
      { speaker: "Youssef", text: "Exactly. That's at least a plausible explanation. The research seems to be fairly inconclusive." },
      { speaker: "Laila", text: "Still, you'd have to agree that it affects sleep. That's undeniably a problem." },
      { speaker: "Youssef", text: "To some extent, yes. Most studies appear to agree on that point." },
      { speaker: "Laila", text: "So what's your position? Is it harmful or not?" },
      { speaker: "Youssef", text: "I'd say it can be, depending on how it's used. Sweeping generalisations rarely help anyone." },
      { speaker: "Laila", text: "Spoken like a true academic! I'll write my essay with a bit more nuance, then." },
    ],
    grammar: {
      title: "Hedging and stance in academic and formal English",
      explanation:
        "Stance language shows how certain a writer is and what they think. Hedging makes claims more cautious so they are accurate and harder to attack. Common hedges include modal verbs (may, might, could), lexical verbs (seem to, appear to, tend to, suggest, indicate), adverbs (possibly, probably, presumably, largely, to some extent) and impersonal phrases ('It could be argued that…', 'There is evidence to suggest that…'). Stance adverbs at the start of a sentence show the writer's attitude: arguably (a claim you can defend), admittedly (accepting a point before disagreeing), undeniably/clearly (strong certainty), surprisingly, interestingly. Good academic writing balances confidence with caution. Do not combine too many hedges ('It might possibly perhaps seem…'), which sounds weak. Another common mistake is using 'seem' without 'to' before a verb: say 'it seems to be', not 'it seems be'.",
      examples: [
        { sentence: "Social media may contribute to sleep problems among teenagers.", note: "Modal 'may' makes the claim cautious." },
        { sentence: "Young people tend to underestimate how long they spend online.", note: "'tend to' generalises without saying 'always'." },
        { sentence: "Arguably, the internet has done more for education than any other invention.", note: "'Arguably' presents a defensible but debatable claim." },
        { sentence: "Admittedly, the study was small; nevertheless, its findings are interesting.", note: "'Admittedly' concedes a point before a contrast." },
        { sentence: "There is some evidence to suggest that exercise improves memory.", note: "Impersonal hedging phrase." },
        { sentence: "The results appear to be inconclusive at this stage.", note: "'appear to' + infinitive: avoids too much certainty." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What is Youssef's opinion of the article's headline?", options: ["It is completely accurate.", "It overstates the problem.", "It is too cautious.", "He hasn't read it."], correct: 1 },
      { question: "Why does Youssef say one example 'doesn't prove anything'?", options: ["Laila's brother is not a teenager.", "A single case is not enough evidence.", "He doesn't believe Laila.", "The study was about adults."], correct: 1 },
      { question: "On which point do Laila and Youssef mostly agree?", options: ["That social media affects sleep", "That social media should be banned", "That the article is excellent", "That teenagers never feel anxious"], correct: 0 },
      { question: "What will Laila change in her essay?", options: ["She will make it shorter.", "She will remove all examples.", "She will write it about her brother.", "She will write it with more nuance."], correct: 3 },
    ],
    grammarExercises: [
      { question: "Which sentence is the most appropriately hedged for an academic essay?", options: ["Social media destroys all teenagers.", "Social media may have a negative effect on some teenagers.", "Social media is 100% bad.", "Everyone knows social media is terrible."], correct: 1 },
      { question: "The new policy ___ to have reduced traffic in the city centre.", options: ["seems", "seem", "is seeming", "seemed be"], correct: 0 },
      { question: "___, the plan is expensive, but it will save money in the long run.", options: ["Conversely", "Undeniably not", "Admittedly", "Arguably not"], correct: 2 },
      { question: "Older people ___ prefer phone calls to text messages.", options: ["tend to", "tend", "are tending", "tending to"], correct: 0 },
      { question: "There is evidence to ___ that reading before bed improves sleep.", options: ["suggesting", "suggested", "suggests", "suggest"], correct: 3 },
      { question: "Which sentence uses too many hedges?", options: ["It may be true.", "It might possibly perhaps seem to be slightly true.", "It appears to be true.", "Arguably, it is true."], correct: 1 },
    ],
    examQuestions: [
      { question: "Saying that 'all Egyptians love football' is a ___.", options: ["nuance", "correlation", "sweeping generalisation", "plausible claim"], correct: 2 },
      { question: "The results were ___, so the scientists are repeating the experiment.", options: ["undeniable", "inconclusive", "overstated", "plausible"], correct: 1 },
      { question: "Karim has been studying all week, so ___ he feels ready for the exam.", options: ["presumably", "admittedly", "conversely", "undeniably not"], correct: 0 },
      { question: "There is a strong ___ between regular exercise and good mental health.", options: ["generalisation", "nuance", "extent", "correlation"], correct: 3 },
      { question: "I agree with you to some ___, but not completely.", options: ["extent", "degree of", "level", "part"], correct: 0 },
      { question: "That's a ___ explanation; it could well be true.", options: ["sweeping", "plausible", "inconclusive", "overstated"], correct: 1 },
      { question: "The internet has ___ changed the way we live; nobody can deny it.", options: ["presumably", "arguably not", "undeniably", "possibly"], correct: 2 },
      { question: "Journalists sometimes ___ the risks to attract more readers.", options: ["understand", "overstate", "admit", "hedge"], correct: 1 },
    ],
    homeworkQuestions: [
      { question: "'Admittedly' is used to…", options: ["accept a point before making a contrasting one", "show total certainty", "end an essay", "give an example"], correct: 0 },
      { question: "Which phrase is a hedge?", options: ["It is a fact that", "It is certain that", "There is no doubt that", "It could be argued that"], correct: 3 },
      { question: "Students ___ to work harder just before exams.", options: ["tend", "seem be", "appear", "are tended"], correct: 0 },
      { question: "A 'nuance' is…", options: ["a loud argument", "a big mistake", "a small difference in meaning or opinion", "a type of study"], correct: 2 },
    ],
    reading: {
      title: "Are Our Phones Really Ruining Us?",
      text:
        "Few topics generate as much anxiety among parents and teachers as the effect of smartphones on young people. Newspapers regularly warn of a generation unable to concentrate, sleep or hold a conversation. Admittedly, these fears are not without foundation. Yet a closer look at the research suggests that the picture is considerably more complicated than many headlines imply, and that some of the most dramatic claims are, at best, overstated.\n\n" +
        "Undeniably, young people spend a great deal of time on their phones. Surveys in many countries, including Egypt, tend to show that teenagers use them for several hours a day, often late into the night. It also seems clear that heavy use at bedtime can interfere with sleep, partly because notifications keep the brain alert and partly because time online simply replaces time asleep. On this point, the evidence appears to be fairly consistent, and arguably it is where parents' concerns are most justified.\n\n" +
        "Elsewhere, however, the findings are far less certain. Studies frequently report a correlation between high screen time and symptoms of anxiety or low mood. It is tempting to conclude that phones cause these problems, but a correlation alone cannot establish this. It is equally plausible that young people who already feel anxious or isolated turn to their phones for comfort or distraction. Presumably, both processes occur to some extent, and researchers are still trying to separate them. Moreover, the size of the effects reported is often small, and some large studies have found that factors such as family relationships and physical activity matter considerably more.\n\n" +
        "Another problem with the debate is its tendency towards sweeping generalisations. 'Screen time' is not a single activity. Watching a lesson online, messaging grandparents in another city and scrolling endlessly through short videos are very different experiences, and it would be surprising if they had identical effects. Some research suggests that passive use, such as scrolling without interacting, may be more strongly associated with negative feelings than active, social use. If so, the question parents should ask is perhaps not 'How long?' but 'How, and for what?'\n\n" +
        "None of this means that concerns should be dismissed. There are genuine risks, from online bullying to the pressure of constantly comparing oneself with others, and young people may need guidance in managing them. Nevertheless, it could be argued that fear-driven messages are counterproductive. Teenagers who are told that their phones are destroying their brains tend to stop listening, especially when their own experience suggests otherwise.\n\n" +
        "Perhaps the most sensible conclusion, then, is a cautious one. Phones are neither the cause of every modern problem nor a harmless toy. Their effects seem to depend largely on how they are used, by whom and in what circumstances. Recognising that nuance is arguably the first step towards helping young people develop a healthier relationship with technology.",
      questions: [
        { question: "What is the writer's main claim about media headlines?", options: ["They are always accurate.", "Some of their dramatic claims are overstated.", "They ignore smartphones.", "They are written by teenagers."], correct: 1 },
        { question: "On which point does the evidence appear to be fairly consistent?", options: ["Phones cause anxiety.", "Phones improve concentration.", "Heavy use at bedtime can affect sleep.", "Teenagers prefer television."], correct: 2 },
        { question: "Why does the writer say a correlation 'cannot establish' that phones cause anxiety?", options: ["Anxious young people may use phones more, rather than the other way round.", "The studies were too large.", "Anxiety does not exist in teenagers.", "Phones were not measured."], correct: 0 },
        { question: "According to some studies, what matters more than screen time?", options: ["The type of phone", "The price of the phone", "School grades", "Family relationships and physical activity"], correct: 3 },
        { question: "What type of phone use may be more linked to negative feelings?", options: ["Active, social use", "Passive scrolling without interacting", "Watching online lessons", "Messaging grandparents"], correct: 1 },
        { question: "In paragraph 4, what does 'sweeping generalisations' refer to?", options: ["Treating all screen time as the same thing", "Cleaning the screen", "Careful research", "Specific examples"], correct: 0 },
        { question: "Why might fear-driven messages be 'counterproductive'?", options: ["They make parents buy more phones.", "They are too expensive to produce.", "Teenagers may stop listening to them.", "They are too cautious."], correct: 2 },
        { question: "Which word in paragraph 2 shows strong certainty?", options: ["tend", "seems", "appears", "Undeniably"], correct: 3 },
        { question: "What is the function of 'Admittedly' in paragraph 1?", options: ["To introduce a new topic", "To accept that the fears have some basis before questioning them", "To show the writer is angry", "To give a statistic"], correct: 1 },
        { question: "How would you describe the writer's overall stance?", options: ["Strongly against smartphones", "Completely unconcerned about any risks", "Balanced and cautious", "Humorous and informal"], correct: 2 },
      ],
    },
    listening: {
      transcript:
        "Thank you for that question. Well, it seems to me that the answer is not as simple as people sometimes suggest. Admittedly, our survey found that students who studied with music tended to score slightly lower in reading tests. However, the difference was small, and the sample was limited to two schools in Alexandria, so the results are arguably inconclusive. It could be that students who struggle with reading are more likely to choose music in the first place. Presumably, the type of music matters too. So I'd be cautious about telling anyone to switch it off completely. More research is clearly needed.",
      questions: [
        { question: "What was the survey about?", options: ["Studying with music", "Learning to play music", "Sleep and exams", "School uniforms"], correct: 0 },
        { question: "What did the survey find?", options: ["Students with music scored much higher.", "Students with music tended to score slightly lower in reading.", "There was no difference at all.", "Music improved maths scores."], correct: 1 },
        { question: "Why does the speaker think the results are inconclusive?", options: ["The test was too easy.", "The students cheated.", "The difference was small and the sample limited.", "The music was too loud."], correct: 2 },
        { question: "What alternative explanation does the speaker suggest?", options: ["Teachers chose the music.", "The schools were noisy.", "The tests were unfair.", "Weaker readers may be more likely to choose music."], correct: 3 },
        { question: "What is the speaker's overall attitude?", options: ["Cautious", "Angry", "Completely certain", "Uninterested"], correct: 0 },
      ],
    },
    discussionQuestions: [
      { question: "Do you think social media does more harm than good? Give a balanced answer.", modelAnswer: "Admittedly, it can waste time and affect sleep. However, it arguably does a lot of good too, especially by helping people stay in touch and learn new skills.", emoji: "📱" },
      { question: "Why is it important to avoid sweeping generalisations in discussions?", modelAnswer: "Generalisations tend to ignore exceptions and can make people defensive. Using more careful language usually makes your argument more convincing and fair.", emoji: "🗣️" },
      { question: "Can using too much hedging make a speaker sound weak? When should you be more direct?", modelAnswer: "I think it can, to some extent. When the evidence is clear or safety is involved, it is better to be direct and say what you mean confidently.", emoji: "🎯" },
    ],
    writingPrompt:
      "Write a balanced opinion paragraph (180–220 words) on whether schools in Egypt should ban phones during the school day. Use at least four hedging expressions and three stance adverbs, such as arguably, admittedly and undeniably.",
    speakingPrompt:
      "Take part in a two-minute mini-debate on whether online friendships are as valuable as real-life ones. Show your stance clearly but carefully, using phrases like 'It seems to me…', 'Arguably…' and 'To some extent…'.",
  },
};

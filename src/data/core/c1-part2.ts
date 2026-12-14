import type { DialogueLine, DiscussionQuestion, LessonData, MCQItem, VocabWord } from "../lessons";

const q = (question: string, options: string[], correct: number): MCQItem => ({ question, options, correct });
const v = (word: string, meaning: string, example: string, emoji: string, arabic: string): VocabWord => ({ word, meaning, example, emoji, arabic });
const d = (speaker: string, text: string): DialogueLine => ({ speaker, text });
const ex = (sentence: string, note: string) => ({ sentence, note });
const dq = (question: string, modelAnswer: string, emoji: string): DiscussionQuestion => ({ question, modelAnswer, emoji });

const LEVEL = "c1";
const LABEL = "C1 Advanced";

export const c1Part2: Record<string, LessonData> = {
  "c1-11": {
    levelId: LEVEL,
    levelLabel: LABEL,
    lessonNumber: 11,
    title: "Speaking idiomatically",
    description: "Understand common English idioms in context and use them naturally, with the right tone and without overusing them.",
    vocabulary: [
      v("the ball is in your court", "it is now your turn to decide or act", "I've made my final offer, so the ball is in your court now.", "🎾", "القرار الآن بيدك"),
      v("cut corners", "do something cheaply or quickly by ignoring rules or quality", "The builders cut corners, and now the roof leaks every winter.", "✂️", "يتهاون ويختصر على حساب الجودة"),
      v("a blessing in disguise", "something that seems bad at first but turns out to be good", "Missing that flight was a blessing in disguise because I met my future business partner.", "🎁", "رُبَّ ضارةٍ نافعة"),
      v("on the same page", "agreeing about something or understanding it in the same way", "Before we contact the client, let's make sure we're all on the same page.", "📄", "متفقون على نفس الفهم"),
      v("hit the nail on the head", "describe a situation or problem exactly", "When Salma said the real problem was communication, she hit the nail on the head.", "🔨", "أصاب كبد الحقيقة"),
      v("bite off more than you can chew", "try to do more than you are able to", "Taking three courses while working full-time, he bit off more than he could chew.", "🍽️", "يحمّل نفسه فوق طاقته"),
      v("go the extra mile", "make more effort than is expected", "Our teacher always goes the extra mile and answers messages at the weekend.", "🏃", "يبذل جهدًا إضافيًا"),
      v("a drop in the ocean", "a very small amount compared with what is needed", "Fifty pounds is a drop in the ocean compared with the cost of the repairs.", "💧", "نقطة في بحر"),
      v("keep someone in the loop", "keep someone informed about what is happening", "Please keep me in the loop while I'm on leave next week.", "🔁", "يُبقي شخصًا على اطّلاع"),
      v("beat around the bush", "avoid saying something directly", "Stop beating around the bush and tell me what the doctor said.", "🌳", "يلفّ ويدور"),
      v("get cold feet", "suddenly become too nervous to do something you planned", "She was going to give the speech but got cold feet at the last minute.", "🥶", "يتراجع خوفًا في اللحظة الأخيرة"),
      v("back to square one", "back at the beginning after a plan has failed", "The supplier cancelled the order, so we're back to square one.", "🔙", "العودة إلى نقطة الصفر"),
    ],
    dialogue: [
      d("Salma", "Karim, have you heard? The client wants to change the whole design of the app. We're back to square one."),
      d("Karim", "Seriously? We spent three weeks on it. Still, maybe it's a blessing in disguise. I never liked the colour scheme anyway."),
      d("Salma", "Ha, you've hit the nail on the head there. But be honest, did we cut corners on the user research?"),
      d("Karim", "A little, maybe. We bit off more than we could chew when we promised to deliver in a month."),
      d("Salma", "True. So what do we tell Mr Hassan? I don't want to beat around the bush with him."),
      d("Karim", "Then let's be direct. We'll tell him we need two more weeks and that we'll go the extra mile on testing."),
      d("Salma", "And we should keep the client in the loop this time: weekly updates, not just one big presentation."),
      d("Karim", "Agreed. I think the problem last time was that we weren't on the same page about what they actually wanted."),
      d("Salma", "Exactly. Their notes were vague, and we filled the gaps with our own assumptions."),
      d("Karim", "Well, I'll draft the new timeline tonight. After that, the ball is in their court."),
      d("Salma", "Just don't get cold feet if they push back on the deadline."),
      d("Karim", "Don't worry. Two weeks is a drop in the ocean compared with redoing everything after launch."),
    ],
    grammar: {
      title: "Using idioms naturally: fixed form, flexible grammar",
      explanation:
        "An idiom is a fixed expression whose meaning cannot be worked out from its individual words. Most of the words in an idiom are fixed: we say 'go the extra mile', not 'go the additional kilometre', and 'back to square one', not 'back to the square one'. However, idioms still follow normal grammar. Verbs change tense and form ('She got cold feet', 'He's been cutting corners'), and pronouns and possessives change to fit the sentence ('Keep me in the loop', 'The ball is in your court'). Idioms are typical of informal and neutral speech, emails between colleagues and journalism, but they are usually avoided in formal academic writing. Common mistakes are translating idioms word for word from Arabic, changing fixed words or articles ('beat around the bushes'), mixing two idioms together, and using too many idioms at once, which sounds forced rather than fluent.",
      examples: [
        ex("He got cold feet and withdrew from the competition.", "The verb 'get' changes to the past tense; the rest of the idiom stays fixed."),
        ex("Could you keep us in the loop about the new schedule?", "The object pronoun changes to fit the speaker ('me', 'us', 'the team')."),
        ex("Losing the contract turned out to be a blessing in disguise.", "Often used with 'turn out to be' to show that a bad event later proved good."),
        ex("I think you've hit the nail on the head.", "Used to agree strongly that someone has described a problem exactly."),
        ex("If we cut corners now, we'll pay for it later.", "Idioms work inside normal grammar structures such as conditionals."),
        ex("Not: 'We're back to the square one.' Correct: 'We're back to square one.'", "Do not add or change articles inside a fixed idiom."),
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      q("Why does Salma say “We're back to square one”?", ["The client approved the design.", "The client wants to change the whole design.", "The team finished the app early.", "Karim lost the project files."], 1),
      q("What does Karim admit the team did when they promised to deliver in a month?", ["They went the extra mile.", "They kept the client in the loop.", "They beat around the bush.", "They took on more than they could manage."], 3),
      q("According to Karim, what was the main problem last time?", ["The team and the client did not agree on what was wanted.", "The colour scheme was too bright.", "Mr Hassan was on holiday.", "The app was too expensive."], 0),
      q("What does Karim mean by “the ball is in their court”?", ["The client has already agreed.", "The team must make another offer.", "The client must decide what happens next.", "He is going to play tennis tonight."], 2),
    ],
    grammarExercises: [
      q("I wish he'd stop beating around the ___ and tell us what he really thinks.", ["tree", "garden", "bush", "forest"], 2),
      q("Which sentence uses the idiom correctly?", ["We're back to square one after the client rejected the plan.", "We're back to the square one after the client rejected the plan.", "We're back to square first after the client rejected the plan.", "We're back at squares one after the client rejected the plan."], 0),
      q("Please keep me in the ___ while I'm away.", ["circle", "line", "round", "loop"], 3),
      q("In which situation is an idiom LEAST appropriate?", ["A chat with a colleague", "A formal academic essay", "A friendly email to your team", "A relaxed podcast interview"], 1),
      q("She was going to give the speech, but she ___ cold feet at the last minute.", ["took", "made", "got", "put"], 2),
      q("“Losing that job turned out to be a blessing in disguise.” What does this mean?", ["The job was hidden from her.", "She hid her happiness about losing the job.", "Losing the job was a complete disaster.", "Something that seemed bad later proved to be good."], 3),
    ],
    examQuestions: [
      q("Donating 100 EGP won't fix all the hospital's problems; it's just a ___.", ["blessing in disguise", "square one", "cold foot", "drop in the ocean"], 3),
      q("“You've hit the nail on the head” means you have…", ["hurt yourself", "described the situation exactly", "made a serious mistake", "finished the job early"], 1),
      q("The builders ___ corners, and now the walls are cracking.", ["cut", "broke", "turned", "made"], 0),
      q("Which idiom means “to do more than is expected”?", ["bite off more than you can chew", "beat around the bush", "go the extra mile", "get cold feet"], 2),
      q("I've sent you my offer. Now the ball is in ___ court.", ["the", "your", "a", "its own"], 1),
      q("Which sentence changes an idiom INCORRECTLY?", ["He went the extra mile for his students.", "They kept us in the loop.", "Let's make sure we're on the same page.", "Stop beating around the bushes."], 3),
      q("Three courses and a full-time job? I think you've bitten off more than you can ___.", ["chew", "eat", "swallow", "bite"], 0),
      q("Why should learners avoid overusing idioms?", ["Idioms are always grammatically wrong.", "Idioms are only used by children.", "Too many idioms can sound unnatural or forced.", "Idioms cannot be used in speech."], 2),
    ],
    homeworkQuestions: [
      q("Before the meeting, let's check that we're all on the same ___.", ["page", "line", "book", "side"], 0),
      q("Choose the best reply: “The supplier just cancelled. We have to find a new one.”", ["Great, that's a drop in the ocean.", "Let's go the extra mile and cancel too.", "Oh no, so we're back to square one.", "You've hit the nail on the head."], 2),
      q("He agreed to join the trip, but the night before he ___ and stayed at home.", ["kept us in the loop", "went the extra mile", "hit the nail on the head", "got cold feet"], 3),
      q("Which idiom describes speaking indirectly?", ["cut corners", "beat around the bush", "a blessing in disguise", "the ball is in your court"], 1),
    ],
    reading: {
      title: "Idioms on the Night Shift",
      text: `When Nour Adel started working at a call centre in Smouha, serving customers of a British energy company, she was confident about her English. She had scored highly on every test at university, she could explain a complicated bill without hesitation, and her grammar was, in her manager's words, “better than mine”. Yet within a week she realised that something was missing. Her colleagues on the night shift, many of whom had grown up watching British comedies, seemed to speak a second language hidden inside the first.

The problem first became clear during a team meeting. Her supervisor, a cheerful man named Hassan, announced that the new billing system had crashed and that the team was “back to square one”. Nour wrote the phrase down, assuming it referred to some kind of office layout. Later, when a customer told her to “stop beating around the bush” and give him a straight answer, she politely explained that she was not near any bushes. The customer laughed, and so, eventually, did she, but she put the phone down feeling embarrassed.

Rather than give up, Nour decided to treat idioms as a project. Every evening she wrote down the expressions she had heard, and the next day she asked a colleague to explain them. She soon noticed patterns. Most idioms, she discovered, cannot be translated word for word, and their words are largely fixed: you can “go the extra mile”, but not “go the additional kilometre”. However, the verbs inside them behave normally, so a customer might say he “got cold feet” about switching suppliers, or a manager might promise to “keep you in the loop”.

She also learned that idioms carry a tone as much as a meaning. When her team leader said that an unhappy client had “hit the nail on the head”, it was a compliment to the client's judgement, not a complaint. When a colleague admitted that he had “cut corners” on a report, he was confessing to careless work. Understanding these shades helped Nour judge how serious a situation really was, something no textbook had taught her.

Perhaps the most important lesson was knowing when not to use idioms. Nour's first attempts were enthusiastic but clumsy. In one email to a senior manager she used five idioms in three sentences, and the reply, though kind, suggested she “keep things simple”. She realised that idioms are like spices in a dish of molokhia: a little adds flavour, but too much spoils the meal. In formal reports she now avoids them almost completely, while in conversation she uses one or two where they fit naturally.

A year later, Nour trains new staff herself. On their first day she hands each of them a small notebook and tells them the story of the bushes. “That embarrassing call was a blessing in disguise,” she says. “It made me listen more carefully than I ever had before.” Her trainees usually laugh, but by the end of their first month most of them have filled at least half the notebook.`,
      questions: [
        q("Where did Nour work?", ["At a British university", "At a call centre in Smouha", "At a power station in Cairo", "At a comedy theatre"], 1),
        q("Why did Nour feel that something was missing after a week?", ["Her grammar was weak.", "She could not explain bills.", "Her manager criticised her.", "Her colleagues used many expressions she did not understand."], 3),
        q("What did Nour first think “back to square one” referred to?", ["The layout of the office", "A computer program", "A type of bill", "A street in Alexandria"], 0),
        q("In paragraph 3, the word “largely” is closest in meaning to…", ["never", "slightly", "mostly", "officially"], 2),
        q("According to the text, which part of an idiom can usually change?", ["The nouns", "The articles", "The number of words", "The tense of the verb"], 3),
        q("What does the example of “cut corners” show?", ["Idioms are always positive.", "Idioms can show how serious a situation is.", "Idioms are used only by managers.", "Idioms are mainly about geography."], 1),
        q("Why did the senior manager suggest that Nour “keep things simple”?", ["Her email had grammar mistakes.", "She wrote the email in Arabic.", "She used too many idioms.", "The email was too short."], 2),
        q("What is the purpose of the comparison with molokhia?", ["To show that idioms should be used in moderation", "To describe Nour's favourite food", "To explain where idioms come from", "To criticise Egyptian cooking"], 0),
        q("What is the overall tone of the text?", ["Angry and critical", "Sad and regretful", "Dry and technical", "Warm and encouraging"], 3),
        q("What can we infer about Nour's trainees?", ["They already know all the idioms.", "They find the notebook idea useful.", "They refuse to write anything down.", "They only work during the day."], 1),
      ],
    },
    listening: {
      transcript:
        "Hi everyone, it's Hassan. Just a quick update before tomorrow's shift. The software company has fixed the billing system, so we're not back to square one after all. I know some of you went the extra mile last night, staying an hour late to call customers back, and I really appreciate it. Tomorrow I'll need two volunteers to test the new screens, so let me know by noon. And please keep me in the loop if any customer complains about being charged twice. Thanks, and get some rest.",
      questions: [
        q("Why is Hassan leaving this message?", ["To cancel tomorrow's shift", "To complain about the team", "To give an update before the next shift", "To ask for a day off"], 2),
        q("What is the news about the billing system?", ["It has been fixed.", "It is still broken.", "It will be replaced next month.", "It was never broken."], 0),
        q("What did some staff do last night?", ["They left early.", "They stayed late to call customers back.", "They tested the new screens.", "They complained to the software company."], 1),
        q("By when should volunteers reply?", ["Tonight", "Tomorrow evening", "Next week", "By noon"], 3),
        q("What does Hassan want to be told about?", ["Staff who arrive late", "New software features", "Customers charged twice", "Compliments from customers"], 2),
      ],
    },
    discussionQuestions: [
      dq("Do you know any Arabic idioms with the same meaning as English ones?", "Yes, 'a drop in the ocean' is almost the same as 'نقطة في بحر'. However, many idioms are completely different, so I try not to translate them word for word.", "🗣️"),
      dq("When is it a bad idea to use idioms?", "It is usually a bad idea in formal writing, such as a report or an academic essay. Idioms can also confuse listeners who are not fluent, so I avoid them in international meetings.", "🎯"),
      dq("Which English idiom do you find most useful, and why?", "I find 'keep me in the loop' very useful at work because it is a polite way to ask for updates. It sounds friendly but still professional.", "💡"),
    ],
    writingPrompt: "Write a short email (150–200 words) to a colleague explaining a problem with a project. Use at least four idioms from this lesson naturally, without overusing them.",
    speakingPrompt: "Tell a two-minute story about a time something went wrong but turned out to be a blessing in disguise. Use at least three idioms from this lesson naturally.",
  },

  "c1-12": {
    levelId: LEVEL,
    levelLabel: LABEL,
    lessonNumber: 12,
    title: "Society & public life",
    description: "Discuss community and civic issues precisely using natural collocations such as 'raise awareness', 'address an issue' and 'play a key role'.",
    vocabulary: [
      v("raise awareness", "make more people know about and understand an issue", "The campaign aims to raise awareness of plastic pollution on our beaches.", "📢", "رفع الوعي"),
      v("public transport", "buses, trains and trams that everyone can use", "More people would use public transport if the buses were more frequent.", "🚌", "المواصلات العامة"),
      v("civic duty", "something a responsible member of society should do", "Many people see keeping their street clean as a civic duty.", "🏛️", "واجب مدني"),
      v("take responsibility", "accept that something is your job or your fault", "Each resident has to take responsibility for the area outside their building.", "🙋", "يتحمّل المسؤولية"),
      v("local authorities", "the official organisations that run a city or district", "The local authorities have promised to repair the street lights next month.", "🏢", "السلطات المحلية"),
      v("voice concerns", "say publicly that you are worried about something", "Several parents voiced concerns about traffic outside the school.", "🗣️", "يعبّر عن مخاوفه"),
      v("address an issue", "start dealing with a problem", "The new committee was formed to address the issue of noise at night.", "🛠️", "يعالج مشكلة"),
      v("community centre", "a building where local people meet for activities and classes", "The community centre offers free computer classes for older residents.", "🏠", "مركز مجتمعي"),
      v("public opinion", "what most people in a society think about something", "Public opinion has shifted strongly in favour of cleaner beaches.", "📊", "الرأي العام"),
      v("make a contribution", "give money, time or effort to help achieve something", "Everyone can make a contribution, even if it is only one hour a month.", "🤲", "يقدّم مساهمة"),
      v("play a key role", "be very important in making something happen", "Schools play a key role in teaching children to respect public spaces.", "🔑", "يؤدي دورًا رئيسيًا"),
      v("social cohesion", "the feeling of connection and trust between people in a society", "Shared neighbourhood events help to build social cohesion.", "🤝", "التماسك الاجتماعي"),
    ],
    dialogue: [
      d("Youssef", "Thanks for staying, Farida. I think tonight's meeting at the community centre went better than expected."),
      d("Farida", "It did. Lots of residents voiced concerns about the rubbish on the Corniche, which is a good start."),
      d("Youssef", "The question is how we actually address the issue. Complaining is easy."),
      d("Farida", "I think we need to raise awareness first. Many people simply don't realise how much plastic ends up in the sea."),
      d("Youssef", "Agreed. And schools could play a key role. Children often teach their parents better than any poster."),
      d("Farida", "We should also contact the local authorities. They're responsible for rubbish collection, after all."),
      d("Youssef", "True, but I don't want us to blame everyone else. Each of us has to take responsibility for our own street."),
      d("Farida", "That's what I like about this campaign: it treats cleanliness as a civic duty, not just the government's job."),
      d("Youssef", "Exactly. If every family makes a small contribution, even an hour a month, the results will be visible."),
      d("Farida", "And events like this build social cohesion. I met three neighbours tonight I'd never spoken to before."),
      d("Youssef", "Public opinion is on our side, too. Nobody wants to swim next to plastic bags."),
      d("Farida", "Then let's draft a plan and share it on the building's group chat tomorrow."),
    ],
    grammar: {
      title: "Collocations: words that naturally go together",
      explanation:
        "A collocation is a combination of words that native speakers use together again and again. The most useful types are verb + noun (raise awareness, address an issue, make a contribution, take responsibility), adjective + noun (public opinion, key role, heavy traffic), noun + noun (community centre, rubbish collection) and adverb + adjective (deeply concerned, highly controversial, widely accepted). Collocations are not grammar rules: other words may be grammatically possible but sound unnatural. Using the right collocation makes your English precise and fluent, especially when you discuss public issues. Common mistakes come from translating directly: 'do a contribution' instead of 'make a contribution', 'make awareness' instead of 'raise awareness', 'strong rain' instead of 'heavy rain'. Learn collocations as complete chunks and notice them in what you read.",
      examples: [
        ex("The campaign has raised awareness of road safety.", "Verb + noun: 'raise awareness', not 'make' or 'rise awareness'."),
        ex("Residents voiced their concerns at the meeting.", "Verb + noun: 'voice concerns' means to say them publicly."),
        ex("Volunteers play a vital role in the hospital.", "Adjective + noun: 'key', 'vital' or 'important' role, with the verb 'play'."),
        ex("Many people are deeply concerned about rising prices.", "Adverb + adjective: 'deeply concerned', not 'strongly concerned'."),
        ex("The new community centre opened last month.", "Noun + noun: the first noun describes the second."),
        ex("Not: 'He did a big effort.' Correct: 'He made a big effort.'", "We 'make' an effort or a contribution; we do not 'do' them."),
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      q("Where was the meeting held?", ["At a school", "At the community centre", "On the Corniche", "At the local authority office"], 1),
      q("What problem were residents worried about?", ["Heavy traffic", "Noise at night", "High prices", "Rubbish on the Corniche"], 3),
      q("Why does Youssef think schools are important?", ["Children often influence their parents.", "Schools have more money than residents.", "Teachers clean the streets.", "Schools are close to the sea."], 0),
      q("What positive side effect of the meeting does Farida mention?", ["She found a new job.", "The authorities attended.", "She met neighbours she had never spoken to.", "The rubbish was collected the same night."], 2),
    ],
    grammarExercises: [
      q("The campaign aims to ___ awareness of plastic pollution.", ["make", "do", "raise", "rise"], 2),
      q("The council has promised to ___ the issue of street lighting.", ["address", "say", "tell", "put"], 0),
      q("Which is a natural collocation?", ["strong rain", "high traffic", "big opinion", "heavy traffic"], 3),
      q("Every resident can ___ a contribution to the project.", ["do", "make", "give out", "take"], 1),
      q("Young people play a ___ role in community life.", ["tall", "heavy", "key", "deep"], 2),
      q("Which sentence contains a collocation error?", ["She took responsibility for the mistake.", "They voiced their concerns at the meeting.", "Volunteers play a vital role.", "He did a big effort to help."], 3),
    ],
    examQuestions: [
      q("Voting and obeying the law are often described as a ___ duty.", ["civilised", "urban", "citizen", "civic"], 3),
      q("Public ___ has shifted in favour of cleaner beaches.", ["mind", "opinion", "thought", "idea"], 1),
      q("The ___ authorities are responsible for rubbish collection in our district.", ["local", "close", "nearby", "home"], 0),
      q("Social ___ means that people in a community feel connected and trust each other.", ["cohesive", "coherence", "cohesion", "collision"], 2),
      q("Which verb collocates with “concerns” in the meaning “say them publicly”?", ["make", "voice", "do", "put"], 1),
      q("Many people rely on public ___ to get to work every day.", ["vehicles", "moving", "travel", "transport"], 3),
      q("Why is it useful to learn collocations as chunks?", ["They make your English sound natural and precise.", "They are always idioms.", "They replace grammar rules.", "They are only used in writing."], 0),
      q("The new library ___ a key role in bringing the neighbourhood together.", ["does", "makes", "plays", "takes"], 2),
    ],
    homeworkQuestions: [
      q("Residents were asked to ___ responsibility for keeping their street clean.", ["take", "make", "do", "put"], 0),
      q("Choose the correct collocation.", ["deeply concern", "highly concern", "deeply concerned", "high concerned"], 2),
      q("A ___ centre offers classes and activities for local people.", ["society", "social", "citizen", "community"], 3),
      q("Which pair is an adjective + noun collocation?", ["raise awareness", "public opinion", "address an issue", "take responsibility"], 1),
    ],
    reading: {
      title: "The Library That Changed a Street",
      text: `Five years ago, the ground floor of an old building in Moharram Bey was an empty shop with broken shutters. Today it is one of the busiest places in the neighbourhood: a small community library run almost entirely by volunteers. Its story shows how ordinary residents, rather than waiting for others to act, can play a key role in public life.

The idea came from Mrs Laila Fathy, a retired Arabic teacher who had watched with concern as the children on her street spent their afternoons with nothing to do. “There was no park, no youth club, nothing,” she recalls. “I kept hearing parents voice concerns about their children, but nobody was doing anything about it.” Instead of simply complaining, she decided to take responsibility herself. She persuaded the building's owner to rent her the shop at a low price and asked her former students to donate books.

The response surprised everyone. Within a month, more than two thousand books had arrived, along with offers of help. A carpenter built shelves free of charge, a group of university students painted the walls, and a local pharmacist agreed to pay the electricity bill. Each person made a contribution, however small, and together those contributions turned a dusty shop into a bright, welcoming space.

Of course, there were difficulties. Some neighbours worried that the library would attract noise and crowds. Mrs Laila addressed the issue directly by inviting them to an open evening, where they could see the reading sessions and homework clubs for themselves. Several of the people who had objected now volunteer there every week. She also worked closely with the local authorities, who eventually provided a permit and, later, a small grant to improve the lighting on the street outside.

What makes the library remarkable is not only the number of books it lends but the effect it has had on social cohesion. Families who had lived on the same street for years without speaking now meet at weekend events. Older residents teach chess and calligraphy; teenagers help younger children with their English homework. Volunteering, for many of them, has become less a chore than a civic duty they are proud to fulfil.

The library has also helped to raise awareness of wider issues. Last year, its volunteers organised a campaign encouraging residents to use public transport and to walk short distances rather than drive, and they ran workshops on recycling. Public opinion in the area, Mrs Laila says, has changed noticeably: people now see the neighbourhood as something they share rather than something that belongs to someone else.

Asked what advice she would give to others, she smiles. “Don't wait for a perfect plan,” she says. “Start with one shelf and one child. The community will do the rest.”`,
      questions: [
        q("What was the library building before?", ["A school", "An empty shop", "A youth club", "A pharmacy"], 1),
        q("Why did Mrs Laila start the library?", ["She wanted to sell books.", "The building's owner asked her to.", "She needed a job after retiring.", "Children on her street had nothing to do in the afternoons."], 3),
        q("How did Mrs Laila get the first books?", ["She asked her former students to donate them.", "She bought them with a grant.", "The local authorities sent them.", "A carpenter brought them."], 0),
        q("In paragraph 3, “free of charge” means…", ["quickly", "carefully", "without payment", "without permission"], 2),
        q("How did Mrs Laila respond to neighbours who worried about noise?", ["She ignored them.", "She closed the library early.", "She moved the library.", "She invited them to see the activities for themselves."], 3),
        q("What did the local authorities eventually do?", ["They closed the library.", "They provided a permit and a small grant.", "They bought new books.", "They organised the recycling workshops."], 1),
        q("According to paragraph 5, what is especially remarkable about the library?", ["Its size", "Its modern computers", "Its effect on how neighbours connect", "Its long opening hours"], 2),
        q("The phrase “less a chore than a civic duty” suggests that volunteers…", ["see their work as a meaningful responsibility", "find volunteering boring", "are paid for their work", "volunteer only once a year"], 0),
        q("What is the main purpose of the article?", ["To criticise the local authorities", "To advertise a bookshop", "To explain how to build shelves", "To show how residents can improve their community"], 3),
        q("What does Mrs Laila's final advice imply?", ["Careful planning is the most important step.", "Small beginnings can lead to bigger results.", "Communities usually reject new ideas.", "Only teachers should start libraries."], 1),
      ],
    },
    listening: {
      transcript:
        "Good morning, Alexandria! This Friday, the Clean Corniche campaign is holding its monthly beach clean-up at Stanley Beach, starting at seven a.m. and finishing before the midday heat. Gloves and bags will be provided, but volunteers are asked to bring their own water bottles to reduce plastic waste. The organisers, who are working with the local authorities, hope to raise awareness of how litter harms marine life. Families are welcome, and children under twelve must be accompanied by an adult. To register, send your name to the campaign's page by Thursday evening.",
      questions: [
        q("Where will the clean-up take place?", ["Montaza Gardens", "The community centre", "Stanley Beach", "Sidi Gaber station"], 2),
        q("Why should volunteers bring their own water bottles?", ["To reduce plastic waste", "Because no water will be sold", "Because the organisers forgot", "Because the beach has no shade"], 0),
        q("What will the organisers provide?", ["Water bottles", "Gloves and bags", "Lunch", "Transport"], 1),
        q("Who must come with an adult?", ["All volunteers", "Teenagers", "Families", "Children under twelve"], 3),
        q("When is the registration deadline?", ["Friday morning", "Wednesday", "Thursday evening", "Saturday"], 2),
      ],
    },
    discussionQuestions: [
      dq("What is one public issue in your area that residents could address themselves?", "In my area, the biggest issue is litter in the streets. Residents could organise a monthly clean-up and agree on fixed times for putting out rubbish.", "🏘️"),
      dq("Should volunteering be part of the school curriculum?", "I think it should, because it teaches young people to take responsibility for their community. However, it should be meaningful, not just a box to tick.", "🤝"),
      dq("How can social media help or harm community life?", "Social media can raise awareness quickly and help neighbours organise events. On the other hand, it can spread rumours and make people argue instead of acting together.", "📱"),
    ],
    writingPrompt: "Write a 200-word article for a community newsletter proposing one project to improve your neighbourhood. Use at least six collocations from this lesson.",
    speakingPrompt: "Give a two-minute talk at a community meeting about why residents should volunteer locally, using collocations such as 'raise awareness' and 'play a key role'.",
  },

  "c1-13": {
    levelId: LEVEL,
    levelLabel: LABEL,
    lessonNumber: 13,
    title: "It is essential that he be…",
    description: "Use the subjunctive and other formal structures to state requirements, recommendations and rules in official writing and speech.",
    vocabulary: [
      v("stipulate", "state clearly in a contract or rule that something must be done", "The contract stipulates that payment be made within thirty days.", "📜", "ينصّ على / يشترط"),
      v("mandatory", "required by a rule or law", "Attendance at the safety briefing is mandatory for all new staff.", "⚠️", "إلزامي"),
      v("recommend", "advise that something should be done", "The doctor recommended that he rest for at least a week.", "👍", "يوصي"),
      v("insist", "demand firmly that something happen", "The manager insisted that every report be checked twice.", "✋", "يُصرّ"),
      v("imperative", "extremely important and urgent", "It is imperative that the documents reach the embassy by Monday.", "❗", "ضروري للغاية"),
      v("compliance", "the act of following a rule or law", "The inspectors checked the factory's compliance with safety regulations.", "✅", "الامتثال"),
      v("regulation", "an official rule made by an organisation or government", "New regulations require all restaurants to display their prices.", "📘", "لائحة"),
      v("submit", "formally give a document to someone in authority", "Applicants must submit their forms before the end of the month.", "📤", "يقدّم (رسميًا)"),
      v("on the premises", "inside a building or on the land that belongs to it", "Smoking is not permitted anywhere on the premises.", "🏢", "داخل المبنى أو المقر"),
      v("henceforth", "from this time on (very formal)", "Henceforth, all meetings will begin at nine o'clock sharp.", "➡️", "من الآن فصاعدًا"),
      v("be advised", "a formal way of saying 'please note'", "Please be advised that the office will be closed during Eid.", "📌", "يُرجى العلم"),
      v("adhere to", "follow a rule, agreement or belief exactly", "All drivers must adhere to the new speed limits.", "🧷", "يلتزم بـ"),
    ],
    dialogue: [
      d("Ahmed", "Welcome to the lab, Mariam. Before you start, there are a few regulations I'm required to go through with you."),
      d("Mariam", "Of course. I read the handbook last night, but I'd appreciate a summary."),
      d("Ahmed", "First, it's mandatory that every employee wear a lab coat and safety glasses on the premises. No exceptions."),
      d("Mariam", "Understood. I also noticed that the handbook stipulates that visitors be accompanied at all times."),
      d("Ahmed", "That's right. Management insists that no visitor enter the clean rooms without a supervisor."),
      d("Mariam", "What about reporting incidents? The handbook was a bit vague there."),
      d("Ahmed", "It is imperative that any spill be reported within ten minutes, however small it seems."),
      d("Mariam", "Even if it's just a few drops?"),
      d("Ahmed", "Even then. Our auditors recommend that every incident be logged, so we can show full compliance."),
      d("Mariam", "That makes sense. Is there a deadline for the safety training?"),
      d("Ahmed", "We request that new staff submit the online test by the end of their first week."),
      d("Mariam", "And if I fail it?"),
      d("Ahmed", "Then it's essential that you not handle any chemicals until you've retaken it. Suffice it to say, nobody wants that."),
      d("Mariam", "I'll make sure I adhere to everything, then. Henceforth, safety glasses are my best friend."),
    ],
    grammar: {
      title: "The mandative subjunctive and other formal structures",
      explanation:
        "After certain verbs (demand, insist, recommend, suggest, request, propose, require, stipulate), adjectives (essential, vital, imperative, crucial, important) and nouns (requirement, recommendation, insistence), formal English uses that + subject + the base form of the verb. The base form is the same for every person: 'It is essential that he be on time', 'The manager insisted that she submit the report'. There is no -s, no past tense and no auxiliary 'do'. The negative is 'not' + base form ('that he not be late') and the passive is 'be' + past participle ('that the forms be signed'). British English often uses 'should' instead ('It is essential that he should be on time'), and in informal British English the present simple is common. In contracts and official notices, however, the subjunctive or 'should' is expected. Some fixed expressions also keep old subjunctive forms: 'Be that as it may', 'Come what may', 'So be it', 'Suffice it to say'. Common mistakes are adding -s ('that she submits'), using 'doesn't' ('that he doesn't be') and mixing styles in one document.",
      examples: [
        ex("It is essential that every visitor wear a badge.", "Adjective + that + base form: 'wear', not 'wears'."),
        ex("The committee recommended that the report be published.", "Passive subjunctive: 'be' + past participle."),
        ex("She insisted that he not drive in the storm.", "Negative subjunctive: 'not' + base form, with no 'does' or 'did'."),
        ex("The contract stipulates that the goods be delivered by June.", "Common in legal and business documents."),
        ex("It is vital that the buyer should be informed in writing.", "British alternative with 'should' + base form."),
        ex("Be that as it may, the rules must be followed.", "Fixed subjunctive expression meaning 'even if that is true'."),
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      q("What must every employee wear on the premises?", ["A name badge and gloves", "A lab coat and safety glasses", "A uniform and boots", "A mask and a hat"], 1),
      q("How quickly must a spill be reported?", ["Within an hour", "By the end of the day", "At the next meeting", "Within ten minutes"], 3),
      q("When must new staff complete the online test?", ["By the end of their first week", "Before their interview", "After one month", "On their first morning"], 0),
      q("What happens if Mariam fails the test?", ["She will lose her job.", "She will move to another department.", "She must not handle chemicals until she retakes it.", "She can only try again next year."], 2),
    ],
    grammarExercises: [
      q("It is essential that every visitor ___ a pass.", ["wears", "wore", "wear", "wearing"], 2),
      q("The committee recommended that the report ___ published immediately.", ["be", "is", "was", "being"], 0),
      q("She insisted that he ___ late again.", ["doesn't be", "wasn't", "won't be", "not be"], 3),
      q("Which sentence is correct in formal English?", ["The director demanded that she submits the plan.", "The director demanded that she submit the plan.", "The director demanded that she submitted the plan.", "The director demanded that she to submit the plan."], 1),
      q("Which sentence shows the common British alternative to the subjunctive?", ["It is vital that he be informed.", "It is vital he informing.", "It is vital that he should be informed.", "It is vital that he will informed."], 2),
      q("Which fixed expression means “I will say only this much, because the rest is obvious”?", ["Come what may", "Be that as it may", "So be it", "Suffice it to say"], 3),
    ],
    examQuestions: [
      q("Wearing a seatbelt is ___; you can be fined if you don't.", ["optional", "voluntary", "flexible", "mandatory"], 3),
      q("The contract ___ that payment be made within 30 days.", ["insists on", "stipulates", "recommends of", "adheres"], 1),
      q("All employees must ___ to the new safety rules.", ["adhere", "obey", "follow", "respect"], 0),
      q("It is crucial that the doors ___ locked after 10 p.m.", ["are being", "will be", "be", "were"], 2),
      q("Smoking is not allowed anywhere on the ___.", ["premise", "premises", "promise", "promises"], 1),
      q("The manager requested that Omar ___ the next meeting.", ["chairs", "chaired", "is chairing", "chair"], 3),
      q("Which word means “from this time on”?", ["henceforth", "beforehand", "thereby", "meanwhile"], 0),
      q("The auditors checked the company's ___ with environmental laws.", ["complaint", "complement", "compliance", "compliment"], 2),
    ],
    homeworkQuestions: [
      q("We propose that the deadline ___ extended by one week.", ["be", "is", "will be", "has been"], 0),
      q("Which sentence uses the subjunctive correctly?", ["It's important that she goes.", "It's important that she will go.", "It's important that she go.", "It's important that she going."], 2),
      q("Please ___ that the office will be closed on Thursday.", ["advise", "advising", "be advise", "be advised"], 3),
      q("Which adjective does NOT normally take the subjunctive?", ["essential", "happy", "vital", "imperative"], 1),
    ],
    reading: {
      title: "Formal Does Not Mean Complicated",
      text: `When Omar Saleh joined a law firm near Raml Station, he expected his first months to be full of courtroom drama. Instead, he spent most of his days reading contracts: long, dense documents written in a style that seemed to belong to another century. “Nobody talks like this,” he complained to his senior colleague, Mrs Farida Mansour, after struggling through a clause that read: “The Supplier requires that all goods be inspected prior to shipment.”

Mrs Farida smiled and asked him to rewrite the clause in everyday English. Omar produced: “The supplier wants someone to check the goods before they're shipped.” She nodded, then pointed out the problems. Who was “someone”? Did “wants” express a wish or an obligation? The original sentence, she explained, left far less room for argument. Its structure, a verb of demand followed by “that” and a base form, signalled clearly that inspection was not optional but required.

Over the following weeks, Omar began to notice the pattern everywhere. A shipping agreement stipulated that the buyer “be notified in writing of any delay”. A tenancy contract insisted that the tenant “not sublet the premises without consent”. A company's internal regulations declared it “imperative that all complaints be recorded within forty-eight hours”. In each case, the verb stayed in its base form regardless of the subject, which gave the sentences a fixed, almost ceremonial quality.

He also learned that this structure, known as the mandative subjunctive, is more common in American English than in British English, where writers often prefer “should”: “It is essential that the buyer should be notified.” Both are correct in formal writing, Mrs Farida told him, but mixing styles within a single document looks careless. What she would not accept in a contract was the casual version, “It is essential that the buyer is notified”, which might pass in an email but could weaken a legal text.

Not all of Omar's lessons were about grammar. Mrs Farida insisted that he read every clause aloud before submitting a draft, because sentences that sound awkward usually hide unclear thinking. She recommended that he keep a list of formal expressions such as “henceforth”, “be advised” and “suffice it to say”, and use them only where they added precision rather than decoration. “Formal does not mean complicated,” she would say. “It means exact.”

Six months later, Omar drafted his first complete contract, for a fishing company in Abu Qir. When the client's lawyer reviewed it, he requested only two small changes, both about prices rather than wording. Mrs Farida read the final version, handed it back and said only, “Good. It is essential that you keep writing like this.” Omar later admitted that it was the best compliment he had ever received, and that he had noticed the subjunctive in it immediately.`,
      questions: [
        q("What did Omar expect his first months at the firm to involve?", ["Reading contracts", "Courtroom drama", "Teaching law students", "Travelling abroad"], 1),
        q("Why did Mrs Farida criticise Omar's rewritten clause?", ["It was too long.", "It used difficult words.", "It had spelling mistakes.", "It was unclear about who had to do what."], 3),
        q("According to paragraph 2, what does the structure “requires that … be inspected” signal?", ["That inspection is an obligation", "That inspection is only a suggestion", "That inspection has already happened", "That inspection is impossible"], 0),
        q("In paragraph 3, “ceremonial” is closest in meaning to…", ["funny", "modern", "formal and traditional", "confusing"], 2),
        q("According to the text, how do British writers often express the same idea?", ["By using the past tense", "By using “will”", "By avoiding obligation", "By using “should”"], 3),
        q("What did Mrs Farida say about mixing styles in one document?", ["It is required by law.", "It looks careless.", "It is common in good contracts.", "It sounds more polite."], 1),
        q("Why did Mrs Farida ask Omar to read clauses aloud?", ["To practise for court", "To improve his accent", "Because awkward sentences often hide unclear thinking", "Because the client could not read"], 2),
        q("What does “Formal does not mean complicated. It means exact.” suggest?", ["Precision matters more than impressive language.", "Formal writing should be long.", "Contracts must use many rare words.", "Simple words are never formal."], 0),
        q("Why did the client's lawyer ask for changes?", ["The grammar was wrong.", "The contract was too short.", "Omar used informal language.", "He wanted to adjust the prices."], 3),
        q("What is amusing about Mrs Farida's final compliment?", ["She criticised Omar in it.", "It used the very structure she had taught him.", "She had not read the contract.", "It was written in Arabic."], 1),
      ],
    },
    listening: {
      transcript:
        "Attention, all staff. Please be advised that the fire alarm system will be tested on Wednesday between ten and eleven a.m. During this time, it is essential that no one use the lifts. Management also requests that all employees leave the building by the nearest staircase when the alarm sounds and gather in the car park, where floor wardens will take a register. Visitors on the premises must be accompanied by their host throughout. We recommend that anyone with a medical condition that makes stairs difficult inform reception by Tuesday afternoon. Thank you for your cooperation.",
      questions: [
        q("What will happen on Wednesday?", ["A staff meeting", "A visit from inspectors", "A fire alarm test", "A lift repair"], 2),
        q("What must nobody do during the test?", ["Use the lifts", "Leave the building", "Make phone calls", "Enter the car park"], 0),
        q("Where should employees gather?", ["At reception", "In the car park", "On the roof", "On the staircase"], 1),
        q("Who must stay with visitors?", ["Floor wardens", "Reception staff", "Security guards", "Their host"], 3),
        q("What should people with a relevant medical condition do?", ["Stay at home", "Use the lifts", "Inform reception by Tuesday afternoon", "Call the fire service"], 2),
      ],
    },
    discussionQuestions: [
      dq("Why do legal and official documents use such formal language?", "I think they use formal language to avoid misunderstanding. A precise structure makes it clear what is required and leaves less room for people to argue later.", "⚖️"),
      dq("Which rules at your workplace or university do you think are essential?", "At my university, it is essential that students cite their sources correctly. I also think it is important that exams be fair and that the rules be the same for everyone.", "📋"),
      dq("Is formal English still necessary in the age of instant messaging?", "Yes, because contracts, official letters and job applications still require it. Informal messages are fine with friends, but formal English shows respect and professionalism.", "💬"),
    ],
    writingPrompt: "Write a formal notice (150–200 words) for a language school setting out five new rules for students. Use at least four subjunctive structures, such as 'It is essential that…' and 'We request that…'.",
    speakingPrompt: "Imagine you are a manager briefing new staff. For two minutes, explain the most important workplace rules, using structures such as 'It is vital that everyone be…'.",
  },

  "c1-14": {
    levelId: LEVEL,
    levelLabel: LABEL,
    lessonNumber: 14,
    title: "Science & innovation",
    description: "Talk and write about science and innovation using prefixes and suffixes to build and recognise new words accurately.",
    vocabulary: [
      v("innovation", "a new idea, method or product", "The company is known for its innovation in medical equipment.", "💡", "ابتكار"),
      v("breakthrough", "an important discovery that solves a problem", "Scientists have made a breakthrough in the treatment of the disease.", "🚀", "إنجاز علمي كبير"),
      v("renewable", "able to be replaced naturally, such as sun or wind energy", "Egypt is investing heavily in renewable energy in the desert.", "☀️", "متجدد"),
      v("sustainability", "the ability to continue without damaging the environment", "The conference focused on sustainability in farming.", "🌱", "الاستدامة"),
      v("unprecedented", "never having happened before", "The city experienced an unprecedented heatwave last summer.", "📈", "غير مسبوق"),
      v("biodegradable", "able to break down naturally without harming the environment", "The shop now uses biodegradable bags made from plant fibres.", "🍃", "قابل للتحلل الحيوي"),
      v("feasibility", "how possible or practical something is", "The engineers are studying the feasibility of a new bridge.", "📐", "الجدوى"),
      v("prototype", "the first model of a product, made for testing", "The students built a prototype of their solar-powered fan.", "🛠️", "نموذج أولي"),
      v("miniaturise", "make something much smaller", "Engineers have managed to miniaturise the sensors so they fit in a watch.", "🔬", "يصغّر الحجم"),
      v("interdisciplinary", "involving several different subjects or fields", "The project is interdisciplinary, combining biology and engineering.", "🔗", "متعدد التخصصات"),
      v("overestimate", "think something is bigger or better than it really is", "We overestimated how quickly customers would accept the new product.", "📏", "يبالغ في التقدير"),
      v("commercialise", "develop a product so it can be sold for profit", "The university hopes to commercialise its new water filter.", "🏷️", "يسوّق تجاريًا"),
    ],
    dialogue: [
      d("Nour", "Hassan, the competition judges want a feasibility study by Sunday. Are we ready?"),
      d("Hassan", "Almost. The prototype works, but I think we overestimated how fast the material breaks down."),
      d("Nour", "How long does it actually take?"),
      d("Hassan", "About ninety days in soil. That's still fully biodegradable, just slower than we claimed."),
      d("Nour", "Then we should rewrite that section. Judges dislike unrealistic claims more than modest results."),
      d("Hassan", "Agreed. On the positive side, using palm fibres makes the whole process far more sustainable than plastic."),
      d("Nour", "And the fibres are renewable. Egypt produces millions of tonnes of palm waste every year."),
      d("Hassan", "Exactly. If we could commercialise it, farmers would earn money from something they currently burn."),
      d("Nour", "That's the real innovation, I think: not the material itself, but turning waste into income."),
      d("Hassan", "Dr Karim said our project is a good example of interdisciplinary work: engineering, agriculture and economics together."),
      d("Nour", "Let's not call it a breakthrough, though. That sounds unprofessional for a student project."),
      d("Hassan", "Fair point. 'A promising first step' sounds far more believable."),
    ],
    grammar: {
      title: "Word formation: prefixes and suffixes",
      explanation:
        "English builds many words by adding prefixes to the beginning or suffixes to the end of a root. Prefixes usually change the meaning but not the word class: un-, in-, dis- and non- make negatives (unlikely, inaccurate, dishonest); im- is used before b, m and p (impossible), il- before l (illegal) and ir- before r (irresponsible); mis- means 'wrongly' (misunderstand), re- means 'again' (rebuild), over- and under- mean 'too much' and 'too little' (overestimate, underfunded), and inter-, bio-, micro- and multi- add specific meanings. Suffixes usually change the word class: -tion, -ment, -ity, -ness and -ance form nouns (innovation, development, feasibility); -able, -ible, -al, -ive and -ous form adjectives (renewable, digital, innovative); -ise/-ize, -ify and -en form verbs (commercialise, simplify, strengthen); -ly forms adverbs. Spelling often changes: feasible becomes feasibility, and sustain becomes sustainable and then sustainability. Common mistakes are choosing the wrong negative prefix ('unpossible', 'inresponsible') and using the wrong word class in a sentence ('the sustainable of the project').",
      examples: [
        ex("The results were unprecedented in the history of the lab.", "un- + precedented: a negative prefix on an adjective."),
        ex("It is illegal to sell medicine without a licence.", "il- is used before roots beginning with l."),
        ex("We completely underestimated the cost of the equipment.", "under- means 'too little'; over- means 'too much'."),
        ex("The feasibility of the project depends on funding.", "-ity forms a noun; note the spelling change from 'feasible'."),
        ex("The team hopes to commercialise the product next year.", "-ise forms a verb from the adjective 'commercial'."),
        ex("Not: 'It is unpossible.' Correct: 'It is impossible.'", "im- is used before p, b and m."),
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      q("What do the judges want by Sunday?", ["A finished product", "A feasibility study", "A video presentation", "A list of investors"], 1),
      q("What mistake did the team make?", ["They used plastic.", "They lost the prototype.", "They missed the deadline.", "They overestimated how fast the material breaks down."], 3),
      q("Why does Nour think palm fibres are a good choice?", ["They are renewable and widely available.", "They are cheap to import.", "They are stronger than steel.", "They break down in one day."], 0),
      q("Why does Nour not want to call the project a “breakthrough”?", ["The word is too long.", "The judges dislike science.", "It sounds exaggerated for a student project.", "Dr Karim told them not to."], 2),
    ],
    grammarExercises: [
      q("The opposite of “possible” is…", ["unpossible", "inpossible", "impossible", "dispossible"], 2),
      q("The team ___ the cost of the project, so they ran out of money halfway through.", ["underestimated", "overestimated", "reestimated", "misestimating"], 0),
      q("Which suffix turns “sustainable” into its usual noun form?", ["-ness", "-ment", "-ion", "-ity"], 3),
      q("Scientists from different fields worked together on this ___ project.", ["multidiscipline", "interdisciplinary", "interdiscipline", "disciplinary-inter"], 1),
      q("The results were ___: nobody had ever seen anything like them.", ["precedented", "preceding", "unprecedented", "disprecedented"], 2),
      q("Which word is spelled correctly?", ["irresponsable", "inresponsible", "unresponsible", "irresponsible"], 3),
    ],
    examQuestions: [
      q("Solar and wind power are ___ sources of energy.", ["disposable", "breakable", "portable", "renewable"], 3),
      q("Before mass production, engineers built a ___ to test the design.", ["protocol", "prototype", "protein", "protest"], 1),
      q("The discovery of penicillin was a major medical ___.", ["breakthrough", "breakdown", "breakout", "break-in"], 0),
      q("Engineers have managed to ___ the sensors so that they fit inside a watch.", ["maximise", "minimum", "miniaturise", "minority"], 2),
      q("Which prefix means “wrongly”?", ["dis-", "mis-", "un-", "re-"], 1),
      q("This bag is ___; it breaks down naturally in a few months.", ["bioactive", "biography", "biology", "biodegradable"], 3),
      q("The company hopes to ___ the new battery and sell it worldwide.", ["commercialise", "commercial", "commerce", "commercially"], 0),
      q("Which of these words is a noun?", ["feasible", "feasibly", "feasibility", "infeasible"], 2),
    ],
    homeworkQuestions: [
      q("Add a prefix to make the opposite of “legal”.", ["illegal", "unlegal", "inlegal", "dislegal"], 0),
      q("The ___ of the project depends on long-term funding.", ["sustain", "sustainable", "sustainability", "sustainably"], 2),
      q("Which suffix forms an adjective from “innovate”?", ["-tion", "-ly", "-or", "-ive"], 3),
      q("Plastic waste threatens the ___ of our beaches.", ["clean", "cleanliness", "cleanly", "cleaned"], 1),
    ],
    reading: {
      title: "From Palm Waste to Packaging",
      text: `Every autumn, after the date harvest, farmers in the oases of Egypt's Western Desert face the same problem: what to do with the mountains of dry palm leaves and fibres left behind. For generations, much of this material has simply been burned, filling the air with smoke and wasting a resource that, according to a growing number of researchers, could be remarkably valuable.

One of those researchers is Dr Salma Nabil, a materials scientist who leads a small interdisciplinary team in Alexandria. Her group, which includes chemists, agricultural engineers and an economist, has spent four years developing a biodegradable packaging material made almost entirely from palm fibres. “People assume innovation means inventing something completely new,” she says. “Often it means looking again at something we have overlooked.”

The early stages were far from smooth. The team's first prototype was strong but unattractive, with a rough brown surface that customers found unappealing. A second version looked better but absorbed water too easily, making it unsuitable for food. Dr Salma admits that the group initially underestimated the difficulty of the task. “We were overconfident,” she says. “We thought the chemistry would be the hard part, but the real challenge was making something people would actually choose to buy.”

The turning point came when a postgraduate student suggested coating the material with a thin layer of natural wax from local beehives. The coated sheets were waterproof, odourless and fully compostable, breaking down in soil within three months. Laboratory tests confirmed their durability, and a local bakery agreed to trial them as bread bags. Its owner reported that customers not only accepted the new packaging but often asked where they could buy more.

Despite the excitement, Dr Salma is careful not to describe the project as a breakthrough. She points out that several questions remain unanswered, particularly about the feasibility of large-scale production. Collecting fibres from scattered farms is costly, and the process still uses more energy than she would like. Commercialising the product, she believes, will require cooperation between farmers, manufacturers and investors, and possibly government incentives to make sustainable packaging competitive with cheap plastic.

Still, the potential benefits are considerable. If the material could be produced widely, farmers would gain a new source of income, air quality in rural areas would improve, and the country's dependence on imported plastics could be reduced. “Sustainability is not only about the environment,” Dr Salma says. “It is about creating systems that work for people economically as well.”

For now, her team continues to refine the formula, experimenting with thinner sheets and new shapes. Their next goal is a container for koshari, which, she laughs, will be “the ultimate test of any Egyptian packaging”.`,
      questions: [
        q("What do many farmers traditionally do with palm waste?", ["Sell it abroad", "Burn it", "Feed it to animals", "Use it for building"], 1),
        q("Why is Dr Salma's team described as interdisciplinary?", ["It works in several countries.", "It is funded by different companies.", "It has many students.", "It includes experts from different fields."], 3),
        q("What does Dr Salma suggest about innovation in paragraph 2?", ["It can mean seeing new value in familiar things.", "It always requires expensive equipment.", "It is mainly about computers.", "It happens only in large companies."], 0),
        q("What was the problem with the second prototype?", ["It was too heavy.", "It looked unattractive.", "It absorbed water too easily.", "It was too expensive."], 2),
        q("In paragraph 3, “overconfident” means…", ["very nervous", "extremely tired", "slightly confused", "too sure of success"], 3),
        q("What made the material waterproof?", ["A plastic film", "A natural wax coating", "A new type of palm", "Heating it in an oven"], 1),
        q("Why does Dr Salma avoid calling the project a breakthrough?", ["She dislikes the media.", "The bakery rejected it.", "Important questions about large-scale production remain.", "The material is not biodegradable."], 2),
        q("Which challenge to commercialisation is mentioned?", ["The cost of collecting fibres from scattered farms", "A lack of interest from customers", "A shortage of palm trees", "Legal problems with patents"], 0),
        q("What is Dr Salma's view of sustainability?", ["It is only about the environment.", "It is too expensive for Egypt.", "It is a passing trend.", "It includes economic benefits for people."], 3),
        q("What is the tone of the final paragraph?", ["Bitter", "Light-hearted", "Strictly formal", "Anxious"], 1),
      ],
    },
    listening: {
      transcript:
        "Welcome to Science Bites. This week we visited the national student innovation fair in Cairo, where more than two hundred teams displayed their prototypes. The winning project, from a secondary school in Tanta, was a low-cost water filter made from recycled materials. The judges praised its affordability and its simple design, which means it can be reproduced in villages without electricity. Second place went to a mobile app that helps farmers predict crop diseases. Next week, we'll interview the winning students about the challenges of turning a school project into a real product.",
      questions: [
        q("Where was the fair held?", ["Alexandria", "Tanta", "Cairo", "Aswan"], 2),
        q("What was the winning project?", ["A low-cost water filter", "A mobile app", "A solar oven", "A robot"], 0),
        q("Why did the judges like the winning design?", ["It used electricity efficiently.", "It was affordable and easy to reproduce.", "It was the largest project.", "It was made by university students."], 1),
        q("What does the second-place app do?", ["It sells crops online.", "It teaches farming skills.", "It measures rainfall.", "It helps farmers predict crop diseases."], 3),
        q("What will happen next week?", ["The fair will open again.", "The judges will be interviewed.", "The winning students will be interviewed.", "A new competition will start."], 2),
      ],
    },
    discussionQuestions: [
      dq("Which recent innovation has made the biggest difference to everyday life in Egypt?", "Mobile payment apps have made a huge difference, because people can pay bills without queuing. They are especially useful for people who live far from a bank.", "🔬"),
      dq("Should governments fund scientific research even when the results are uncertain?", "I believe they should, because many important breakthroughs came from research that seemed impractical at first. Without public funding, only immediately profitable ideas would be explored.", "🏛️"),
      dq("How can young Egyptians be encouraged to study science?", "Schools could organise more practical experiments and science fairs instead of relying on memorisation. Meeting real scientists would also help students see science as a possible career.", "🧪"),
    ],
    writingPrompt: "Write a 200-word description of an invention that could solve a problem in your city. Use at least eight words formed with prefixes or suffixes, such as 'affordable' or 'reusable'.",
    speakingPrompt: "Present your own invention idea to a panel of investors for two minutes, explaining its feasibility and benefits and using word-formation vocabulary from this lesson.",
  },

  "c1-15": {
    levelId: LEVEL,
    levelLabel: LABEL,
    lessonNumber: 15,
    title: "Winning people over",
    description: "Persuade an audience using rhetorical questions, emphatic structures, strong but honest language and a clear call to action.",
    vocabulary: [
      v("compelling", "so strong or interesting that it makes you believe or act", "She presented a compelling case for building a new school library.", "🧲", "مُقنِع"),
      v("persuade", "make someone agree to do or believe something", "It took weeks to persuade my parents to let me study abroad.", "🤝", "يُقنع"),
      v("appeal to", "try to attract someone's feelings, interests or reason", "The advert appeals to parents' wish to protect their children.", "❤️", "يستميل / يخاطب"),
      v("rhetorical question", "a question asked for effect, not to get an answer", "“Who doesn't want cleaner streets?” is a rhetorical question.", "❓", "سؤال بلاغي"),
      v("undeniable", "clearly true; impossible to argue against", "The benefits of regular exercise are undeniable.", "✔️", "لا يمكن إنكاره"),
      v("win someone over", "gain someone's support or agreement", "His honesty won the sceptical investors over.", "🏆", "يكسب تأييد شخص"),
      v("emphasise", "give special importance to something", "The speaker emphasised that the course was completely free.", "🔊", "يؤكد"),
      v("counterargument", "an argument against another argument", "A strong essay anticipates and answers the main counterargument.", "⚖️", "حجة مضادة"),
      v("credibility", "the quality of being believed and trusted", "Using false statistics will destroy your credibility.", "🛡️", "المصداقية"),
      v("call to action", "words that tell the audience exactly what to do next", "Every good advert ends with a clear call to action.", "📣", "دعوة إلى التحرك"),
      v("sway", "influence someone's opinion or decision", "Nothing he said could sway the committee.", "🌬️", "يؤثر على"),
      v("testimonial", "a statement from a satisfied customer or user", "The website includes testimonials from former students.", "💬", "شهادة عميل"),
    ],
    dialogue: [
      d("Laila", "Omar, the parents' meeting is tomorrow. How do we persuade them to sign up for the reading programme?"),
      d("Omar", "Start with a rhetorical question. Something like, 'Don't we all want our children to love books?'"),
      d("Laila", "Nice. It appeals to their feelings straight away. But we need facts too, or we'll lose credibility."),
      d("Omar", "True. We can show that students in last year's group improved their reading scores by thirty per cent."),
      d("Laila", "That's a compelling figure. And we have a testimonial from Mrs Nour. Her son now reads every night."),
      d("Omar", "Perfect. Let's also emphasise that the programme is affordable: two hundred pounds a month."),
      d("Laila", "Some parents will raise a counterargument, though. They'll say their children already have too much homework."),
      d("Omar", "Then we answer it directly: the sessions replace screen time, not study time. For most families, that's undeniable."),
      d("Laila", "I like that. We do need to be honest, though. No exaggerated promises."),
      d("Omar", "Absolutely. People can tell when they're being sold something, and it never sways them."),
      d("Laila", "And we finish with a clear call to action: 'Register tonight, and your child starts on Sunday.'"),
      d("Omar", "If we get that right, I think we'll win most of them over."),
    ],
    grammar: {
      title: "The language of persuasion",
      explanation:
        "Persuasive speakers combine three appeals: logic (facts, figures, examples), emotion (stories, images, feelings) and credibility (honesty, expertise, testimonials). Several structures support these appeals. Rhetorical questions involve the audience without expecting an answer: 'Isn't it time we acted?' Emphatic 'do/does/did' + base form adds force: 'We do need your support.' Inclusive 'we', 'us' and 'our' make listeners feel part of a team. First conditionals show consequences: 'If we act now, thousands of children will benefit.' Imperatives create a call to action: 'Register today.' Intensifiers strengthen adjectives, but extreme adjectives take 'absolutely' or 'truly', not 'very': 'absolutely essential', not 'very essential'. A common mistake is exaggeration: too many superlatives and unsupported claims damage credibility, and a strong argument also answers the obvious counterargument instead of ignoring it.",
      examples: [
        ex("Can we really afford to ignore this problem any longer?", "A rhetorical question: the expected answer is obvious ('No')."),
        ex("We do understand your concerns about the cost.", "Emphatic 'do' + base form shows sincerity and strength."),
        ex("If we start today, our children will reap the benefits.", "First conditional + inclusive 'we/our' to show shared consequences."),
        ex("Some say it's too expensive; in fact, it costs less than a daily snack.", "Answering a counterargument directly builds trust."),
        ex("Join us this Saturday and make a real difference.", "An imperative call to action tells the audience what to do."),
        ex("Not: 'This is very essential.' Correct: 'This is absolutely essential.'", "Extreme adjectives take 'absolutely', not 'very'."),
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      q("What is the purpose of tomorrow's meeting?", ["To hire new teachers", "To persuade parents to join a reading programme", "To discuss exam results", "To sell books"], 1),
      q("How much does the programme cost?", ["One hundred pounds a week", "Nothing", "Five hundred pounds a term", "Two hundred pounds a month"], 3),
      q("What counterargument do they expect from parents?", ["Children already have too much homework.", "The programme is too far away.", "The teachers are inexperienced.", "The books are too expensive."], 0),
      q("How do they plan to end the presentation?", ["With a joke", "With a long list of statistics", "With a clear call to action", "With a video"], 2),
    ],
    grammarExercises: [
      q("Which of these is a rhetorical question?", ["What time does the meeting start?", "How much does the course cost?", "Can we really afford to ignore this problem?", "Where is the venue?"], 2),
      q("We ___ need your support; without it, the project will fail.", ["do", "are", "make", "does"], 0),
      q("Which sentence is INCORRECT?", ["This offer is absolutely fantastic.", "This is a truly remarkable result.", "It is absolutely essential that we act.", "This plan is very essential."], 3),
      q("Which technique uses “we” and “us” to make the audience feel part of a group?", ["Statistics", "Inclusive language", "Testimonials", "Counterarguments"], 1),
      q("If we ___ now, thousands of children will benefit.", ["acted", "will act", "act", "would act"], 2),
      q("Which sentence is the best call to action?", ["Many people like reading.", "Reading has a long history.", "Some schools have libraries.", "Sign up today and give your child a head start."], 3),
    ],
    examQuestions: [
      q("Her argument was so ___ that the whole committee changed its mind.", ["compelled", "compulsory", "complaining", "compelling"], 3),
      q("Using made-up statistics will damage your ___.", ["credit card", "credibility", "creativity", "creation"], 1),
      q("A good speaker anticipates the ___ and answers it before the audience raises it.", ["counterargument", "countdown", "counterfeit", "counterpart"], 0),
      q("The advert ___ to parents' desire to protect their children.", ["persuades", "sways", "appeals", "wins"], 2),
      q("Which word means “a statement from a satisfied customer”?", ["testament", "testimonial", "attestation", "protest"], 1),
      q("Nothing she said could ___ the judges; they had already decided.", ["swim", "swear", "swallow", "sway"], 3),
      q("It is ___ that the new road has reduced traffic; everyone can see the difference.", ["undeniable", "unaffordable", "unreliable", "unavailable"], 0),
      q("Why is it risky to exaggerate in persuasive speech?", ["It makes speeches shorter.", "It is grammatically incorrect.", "The audience may stop trusting the speaker.", "It is too emotional."], 2),
    ],
    homeworkQuestions: [
      q("We managed to ___ the investors over with a clear, honest plan.", ["win", "gain", "earn", "take"], 0),
      q("Choose the best opening for a persuasive talk on recycling.", ["Recycling is a word.", "I will now talk about something.", "Imagine a beach with no plastic at all. Isn't that worth working for?", "Plastic was invented a long time ago."], 2),
      q("Let me ___ one point: this programme is completely free.", ["emphasis", "emphatic", "emphasising", "emphasise"], 3),
      q("Which are the three classic types of persuasive appeal?", ["Speed, size and colour", "Logic, emotion and credibility", "Grammar, spelling and punctuation", "Questions, answers and examples"], 1),
    ],
    reading: {
      title: "Giving Facts a Voice",
      text: `Karim Mostafa still remembers the silence. Standing in front of five investors in a glass-walled office in Cairo, he had just spent twenty minutes presenting his company, a small business that installs solar water heaters on rooftops in Alexandria. He had shown thirty slides packed with graphs, technical specifications and cost tables. When he finished, one investor looked at her watch, thanked him politely and asked if he had anything else to add. He did not. Nobody invested.

On the train home, Karim replayed the presentation in his head. His figures had been accurate and his product was genuinely good, so why had nobody been persuaded? The answer came a week later from an unexpected source: his aunt Farida, a retired teacher who had spent thirty years convincing teenagers to do their homework. “You gave them information,” she told him, “but you didn't give them a reason to care.”

She explained that persuasion rests on three foundations, which the ancient Greeks had already described: logic, emotion and credibility. Karim's pitch had been all logic. It had not appealed to the investors' feelings, and because he had read from his slides without looking up, he had done little to build trust. “People don't buy a product,” Farida said. “They buy a story they believe in, told by someone they believe.”

Karim rebuilt the pitch from the beginning. Instead of opening with a graph, he opened with a question: “How many of you have taken a cold shower in winter because the gas cylinder ran out?” Several investors smiled. He then told the story of his first customer, an elderly woman in Agami who had struggled for years to carry heavy gas cylinders up four flights of stairs. Her testimonial, a short video in which she proudly showed off her new heater, made the problem vivid in a way no statistic could.

Only after this did he present the numbers, and he chose just three: the monthly saving for a typical family, the number of sunny days in Alexandria each year, and the company's growth over the previous twelve months. He anticipated the most obvious counterargument, that solar heaters are too expensive for ordinary families, and answered it with a simple instalment plan. Finally, he ended with a clear call to action, inviting the investors to visit a rooftop installation the following week.

The second pitch lasted twelve minutes. This time the questions went on for nearly an hour, and two of the investors accepted his invitation. Within three months, one of them had invested enough for Karim to hire four new technicians.

Looking back, Karim insists that the lesson was not about tricks or clever slogans. “I didn't change my product, and I didn't exaggerate anything,” he says. “I simply stopped assuming that facts speak for themselves. They don't. You have to give them a voice.”`,
      questions: [
        q("What does Karim's company do?", ["It sells gas cylinders.", "It installs solar water heaters.", "It builds apartment blocks.", "It repairs air conditioners."], 1),
        q("What was the main weakness of Karim's first pitch?", ["His figures were wrong.", "It was too short.", "His product was poor.", "It gave information but no reason to care."], 3),
        q("Who helped Karim understand his mistake?", ["His aunt", "One of the investors", "His first customer", "A business coach"], 0),
        q("Why had Karim done little to build trust in the first pitch?", ["He arrived late.", "He told too many jokes.", "He read from his slides without looking up.", "He wore informal clothes."], 2),
        q("How did Karim open his second pitch?", ["With a graph", "With a joke about investors", "With his company's history", "With a question about cold showers"], 3),
        q("Why was the elderly woman's video effective?", ["It was very long.", "It made the problem real and vivid.", "It contained many statistics.", "It was filmed professionally."], 1),
        q("How did Karim respond to the counterargument about cost?", ["He ignored it.", "He cut his prices in half.", "He offered an instalment plan.", "He said cost does not matter."], 2),
        q("In paragraph 6, the long question session suggests that the investors…", ["were genuinely interested", "were confused", "wanted to leave", "disliked the product"], 0),
        q("What does Karim mean by “You have to give them a voice”?", ["Facts should be shouted.", "He hired a professional speaker.", "Investors should speak first.", "Facts need to be presented in a meaningful way."], 3),
        q("What is the main purpose of the text?", ["To advertise solar heaters", "To show how persuasive techniques helped a pitch succeed", "To criticise investors", "To explain how solar heaters work"], 1),
      ],
    },
    listening: {
      transcript:
        "Did you know that one blood donation can help save up to three lives? Every day, hospitals across Alexandria need hundreds of units of blood for accident victims, surgery patients and children with blood disorders. Yet only a small fraction of eligible adults ever donate. Donating takes less than thirty minutes, it's safe, and you'll receive a free health check at the same time. This Saturday, a mobile donation unit will be outside Sidi Gaber station from nine until four. So why not give half an hour of your weekend to give someone else a lifetime? Come along. We're counting on you.",
      questions: [
        q("How many lives can one donation help save?", ["One", "Two", "Up to three", "Ten"], 2),
        q("How long does donating take?", ["Less than thirty minutes", "About an hour", "Two hours", "Half a day"], 0),
        q("What extra benefit do donors receive?", ["A free meal", "A free health check", "A cash payment", "A certificate"], 1),
        q("Where will the mobile unit be?", ["At the university hospital", "In Montaza", "On the Corniche", "Outside Sidi Gaber station"], 3),
        q("Which technique is used in “So why not give half an hour of your weekend…?”", ["A testimonial", "A statistic", "A rhetorical question", "A counterargument"], 2),
      ],
    },
    discussionQuestions: [
      dq("Which is more persuasive for you: facts or stories? Why?", "Stories usually affect me more because I can imagine myself in the situation. However, I need some facts as well, or I start to doubt the speaker.", "🎤"),
      dq("Can persuasive language ever be unethical?", "Yes, when it hides important information or plays on people's fears to sell something useless. Persuasion is ethical only when the speaker is honest about what they offer.", "🤔"),
      dq("Think of an advert that persuaded you to buy something. What techniques did it use?", "I remember an advert for a language course that used testimonials from real students. It also had a clear call to action with a limited-time discount, which made me register quickly.", "📺"),
    ],
    writingPrompt: "Write a 200-word persuasive leaflet encouraging people in your area to use public transport. Include a rhetorical question, a statistic, an answer to a counterargument and a call to action.",
    speakingPrompt: "Give a two-minute persuasive speech to convince your classmates to join a volunteer project, using logical, emotional and credibility appeals.",
  },
  "c1-16": {
    levelId: LEVEL,
    levelLabel: LABEL,
    lessonNumber: 16,
    title: "In other words",
    description: "Report other writers' ideas accurately, paraphrase sources in your own words and cite them correctly in academic and professional writing.",
    vocabulary: [
      v("paraphrase", "express someone's idea again in different words", "Try to paraphrase the author's argument instead of copying her sentences.", "🔄", "يعيد الصياغة"),
      v("cite", "name the source of an idea or quotation", "You must cite every source you use in your essay.", "📑", "يستشهد بمصدر"),
      v("plagiarism", "presenting someone else's work or ideas as your own", "The university treats plagiarism as a serious offence.", "🚫", "السرقة الأدبية"),
      v("claim", "say something is true, often without proof", "The company claims that its product doubles reading speed.", "📢", "يزعم"),
      v("acknowledge", "accept or admit that something is true", "The author acknowledges that her sample was quite small.", "🙆", "يُقرّ بـ"),
      v("contend", "state strongly that something is true in an argument", "Some economists contend that higher taxes would slow growth.", "🗯️", "يؤكد في جدال"),
      v("dispute", "say that something is not correct or true", "Several scientists dispute the accuracy of these figures.", "❌", "يعترض على / يشكّك في"),
      v("according to", "as stated or reported by someone", "According to the report, unemployment fell slightly last year.", "📰", "وفقًا لـ"),
      v("point out", "mention a fact that others may not have noticed", "As the author points out, most accidents happen close to home.", "👉", "يشير إلى"),
      v("findings", "the results of a study or investigation", "The study's findings suggest that sleep improves memory.", "🔍", "نتائج البحث"),
      v("attribute", "say that something was written, said or caused by someone", "This famous quotation is often wrongly attributed to Einstein.", "🏷️", "ينسب إلى"),
      v("reference list", "the list of sources at the end of an academic text", "Check that every author you mention appears in your reference list.", "📚", "قائمة المراجع"),
    ],
    dialogue: [
      d("Dr Youssef", "Salma, I've read your literature review. The ideas are good, but some paragraphs are too close to the original sources."),
      d("Salma", "Do you mean I've plagiarised? I cited every author."),
      d("Dr Youssef", "Citing is essential, but if you keep someone's sentence structure and just change a few words, it's still a problem. You need to paraphrase properly."),
      d("Salma", "How do I do that without changing the meaning?"),
      d("Dr Youssef", "Read the passage, close the book, and write the idea in your own words. Then check it against the original."),
      d("Salma", "That makes sense. What about reporting verbs? I used 'says' about twenty times."),
      d("Dr Youssef", "Choose verbs that show the writer's position. If an author is confident, she 'argues' or 'contends'. If she accepts a weakness, she 'acknowledges' it."),
      d("Salma", "And if other researchers don't agree with a source?"),
      d("Dr Youssef", "Then you can write that they dispute her claim, as long as you cite them too."),
      d("Salma", "Should I use 'according to' as well?"),
      d("Dr Youssef", "Yes, but not in every sentence. Vary it: 'As Hassan points out…' or 'Hassan's findings suggest that…'."),
      d("Salma", "What tense should I use? Some of my sources are from the 1990s."),
      d("Dr Youssef", "Use the past for a specific study, 'Hassan found that…', and the present for ideas that are still discussed, 'Hassan argues that…'."),
      d("Salma", "Thank you. I'll revise it and update my reference list by Thursday."),
    ],
    grammar: {
      title: "Reporting, paraphrasing and citing sources",
      explanation:
        "Reporting verbs show your attitude to a source. Neutral verbs include state, note, report and explain; strong verbs include argue, contend, maintain and assert; verbs of acceptance include acknowledge and concede; verbs of doubt include claim, question and dispute. Most take a that-clause ('She argues that…'), but some take a noun ('Critics dispute the figures'). Use the present simple for ideas and positions that are still relevant ('Mansour argues'), the past simple for a specific study ('In 2019, Mansour found'), and the present perfect for a body of research ('Several studies have shown'). Other signals are 'According to X', 'As X points out' and 'In X's view'. To paraphrase, change the vocabulary, the word class and the sentence structure while keeping the meaning, and always cite the source. Common mistakes are reporting twice ('According to X, he says…'), adding a preposition ('argues about that'), choosing 'claim' when you do not mean to show doubt, and 'patchwriting', which means changing only a few words of the original.",
      examples: [
        ex("Hamdy argues that most plagiarism is caused by a lack of skills.", "Present simple for a writer's current position."),
        ex("In a 2021 study, researchers found that sleep improves recall.", "Past simple for the results of a specific study."),
        ex("Several studies have shown a link between exercise and mood.", "Present perfect for a body of research up to now."),
        ex("The author acknowledges that her sample was small.", "'Acknowledge' shows the writer accepts a weakness."),
        ex("The manufacturer claims that the device halves energy use.", "'Claim' suggests the reporter is not fully convinced."),
        ex("Not: 'According to the report, it says that…' Correct: 'According to the report, …'", "Do not report the same source twice in one sentence."),
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      q("What is Dr Youssef's main concern about Salma's literature review?", ["Her ideas are weak.", "Some paragraphs are too close to the original sources.", "She forgot to cite any authors.", "It is far too short."], 1),
      q("What method does Dr Youssef recommend for paraphrasing?", ["Changing every third word", "Using a translation app", "Copying the passage and adding quotation marks", "Reading, closing the book and writing the idea in your own words"], 3),
      q("Which verb does he suggest when an author accepts a weakness?", ["acknowledges", "contends", "disputes", "argues"], 0),
      q("When should Salma use the past tense?", ["For all sources", "For ideas that are still discussed", "For a specific study", "Never in academic writing"], 2),
    ],
    grammarExercises: [
      q("Which verb shows that the writer doubts the source? “Hassan ___ that his method doubles reading speed.”", ["explains", "notes", "claims", "shows"], 2),
      q("Which sentence is correct?", ["According to the report, unemployment fell by 2% last year.", "According to the report, it says unemployment fell by 2%.", "According to the report, they say unemployment fell by 2%.", "According to the report, the report says unemployment fell by 2%."], 0),
      q("In her 2019 study, Dr Mansour ___ that students who slept more scored higher.", ["finds", "has been finding", "is finding", "found"], 3),
      q("Which is the best paraphrase of “The rapid growth of cities has increased pressure on water supplies”?", ["The rapid growth of cities has increased pressure on water supplies, I think.", "Because cities are expanding quickly, their water supplies are under greater strain.", "Cities growth rapid increased water pressure.", "Water supplies have nothing to do with how cities grow."], 1),
      q("Critics ___ the accuracy of the figures, arguing that the sample was too small.", ["acknowledge", "accept", "dispute", "attribute"], 2),
      q("Which sentence is grammatically correct?", ["The author argues about that prices will rise.", "According to the author, she says prices will rise.", "The author argues prices to rise.", "The author argues that prices will rise."], 3),
    ],
    examQuestions: [
      q("Copying someone's work without acknowledging it is called ___.", ["paraphrase", "citation", "reference", "plagiarism"], 3),
      q("You must ___ every source you use in your essay.", ["site", "cite", "sight", "cited"], 1),
      q("The researcher ___ that her sample was small, but said the results were still useful.", ["acknowledged", "disputed", "denied", "attributed"], 0),
      q("The study's ___ suggest that sleep improves memory.", ["founders", "finds", "findings", "finders"], 2),
      q("As the author ___, most accidents happen close to home.", ["points", "points out", "pointing out", "point to out"], 1),
      q("Many historians ___ the invention of paper to the Chinese.", ["contribute", "distribute", "attach", "attribute"], 3),
      q("Several studies ___ that bilingual children are better at multitasking.", ["have shown", "are showing", "shows", "has shown"], 0),
      q("The author ___ that the policy has failed, and she gives three detailed reasons.", ["denies", "concedes", "contends", "questions"], 2),
    ],
    homeworkQuestions: [
      q("At the end of an academic essay, you list all your sources in a ___.", ["reference list", "shopping list", "waiting list", "word list"], 0),
      q("Which is NOT a good paraphrasing technique?", ["Using synonyms", "Changing the sentence structure", "Changing the original meaning", "Changing the word class"], 2),
      q("___ the World Health Organization, regular exercise reduces stress.", ["Accorded to", "In according with", "Account of", "According to"], 3),
      q("Which reporting verb is the most neutral?", ["claim", "state", "dispute", "concede"], 1),
    ],
    reading: {
      title: "Borrowed Words",
      text: `At the writing centre of a large university in Alexandria, the busiest week of the year is not exam week but the week before final assignments are due. Students queue outside the small office with laptops open, anxious about one question above all others: “Is this plagiarism?”

Farida Hamdy, who has run the centre for eight years, says the question reveals a widespread misunderstanding. “Most students who plagiarise are not trying to cheat,” she explains. “They simply don't know how to use other people's ideas properly.” In her experience, the problem rarely involves copying whole essays. Far more common is what researchers call “patchwriting”: taking a sentence from a source, replacing a few words with synonyms and presenting the result as a paraphrase.

To show the difference, Farida uses a simple example. She gives students an original sentence: “The rapid expansion of coastal cities has placed considerable strain on local water supplies.” A patchwritten version might read: “The quick growth of coastal cities has put great pressure on local water supplies.” The words have changed, she points out, but the structure, the order of ideas and even the rhythm are borrowed. A genuine paraphrase rebuilds the idea from the inside: “As cities along the coast grow, they are finding it increasingly difficult to provide enough water for their residents.” Both versions, she adds, still require a citation, because the idea belongs to someone else even when the words do not.

Farida's method is deliberately low-tech. She asks students to read a passage twice, close the source and explain the idea aloud to her as if to a friend. Only then do they write it down. Afterwards, they compare their version with the original to check that the meaning is accurate and that no distinctive phrases have slipped through. “If a phrase is so precise or memorable that you can't improve on it,” she says, “quote it directly and use quotation marks. That's not weakness; it's honesty.”

The centre also teaches students how to choose reporting verbs. Many arrive with essays in which every author simply “says” something. Farida encourages them to think about stance. Does the author argue, suggest or merely note a point? Does the student accept the claim, or should they signal doubt with a verb like “claims” or “asserts”? “Reporting verbs are where your own voice appears,” she tells them. “They show the reader what you think of the evidence.”

Not everyone is convinced that the approach works. Some lecturers contend that students should simply be punished more severely. Farida acknowledges that deliberate cheating must have consequences, but she disputes the idea that punishment alone changes behaviour. Her own records suggest otherwise: since the centre began offering paraphrasing workshops, the number of plagiarism cases reported in her faculty has fallen by more than a third.

Her final piece of advice is always the same. “Your sources are guests in your essay,” she says. “Introduce them politely, let them speak, and then tell the reader what you think.”`,
      questions: [
        q("When is the writing centre busiest?", ["During exam week", "In the week before final assignments are due", "At the start of the academic year", "During the summer"], 1),
        q("According to Farida, why do most students plagiarise?", ["They want higher grades.", "They are lazy.", "Their lecturers encourage it.", "They do not know how to use sources properly."], 3),
        q("What is “patchwriting”?", ["Replacing a few words in a source sentence and calling it a paraphrase", "Copying a whole essay", "Writing without any sources", "Using too many quotations"], 0),
        q("Why is the “quick growth” version still a problem?", ["It changes the meaning.", "It contains grammar mistakes.", "It keeps the original structure and order of ideas.", "It is much longer."], 2),
        q("According to paragraph 3, when is a citation needed?", ["Only for direct quotations", "Only for statistics", "Only when the words are copied", "Whenever the idea comes from someone else"], 3),
        q("Why does Farida ask students to explain the idea aloud first?", ["To practise their pronunciation", "To make sure they understand the idea before writing it in their own words", "To save time", "To test their memory of the exact words"], 1),
        q("When does Farida recommend quoting directly?", ["Never", "When the source is very long", "When a phrase is too precise or memorable to improve", "When the student is short of time"], 2),
        q("What does Farida mean by “Reporting verbs are where your own voice appears”?", ["The choice of verb reveals the writer's attitude to the source.", "Students should read their essays aloud.", "Verbs are the most important words in English.", "Students should only use their own ideas."], 0),
        q("What evidence does Farida give that her approach works?", ["Students say they enjoy it.", "Lecturers have praised it.", "Other universities have copied it.", "Plagiarism cases in her faculty have fallen by more than a third."], 3),
        q("What is the purpose of the final comparison with guests?", ["To complain about difficult students", "To sum up how sources should be used respectfully in an essay", "To describe the centre's hospitality", "To explain how to write a reference list"], 1),
      ],
    },
    listening: {
      transcript:
        "Before you submit your assignments, a word about referencing. Every time you use another writer's idea, whether you quote it or paraphrase it, you must cite the source in the text and include it in your reference list. For direct quotations, use quotation marks and give the page number. Please don't rely on long quotations; I want to see your understanding, so no more than ten per cent of your essay should be quoted. And remember, using an online paraphrasing tool to disguise someone else's work still counts as plagiarism. If you're unsure, book a session at the writing centre before the deadline on the twentieth.",
      questions: [
        q("What is the main topic of the talk?", ["Exam dates", "Choosing essay topics", "How to reference sources", "Using the library"], 2),
        q("What must students add for direct quotations?", ["The page number", "The author's photo", "A summary", "A translation"], 0),
        q("What is the maximum amount of an essay that should be quoted?", ["Five per cent", "Ten per cent", "A quarter", "Half"], 1),
        q("What does the speaker say about online paraphrasing tools?", ["They are recommended.", "They are only for quotations.", "They are a good way to save time.", "Using them to disguise others' work is still plagiarism."], 3),
        q("When is the deadline?", ["The tenth", "The fifteenth", "The twentieth", "The thirtieth"], 2),
      ],
    },
    discussionQuestions: [
      dq("Why is plagiarism treated so seriously at universities?", "It is treated seriously because it is a form of dishonesty that takes credit for someone else's work. It also stops lecturers from seeing what students actually understand.", "📚"),
      dq("Is it harder to paraphrase in a second language? Why?", "Yes, because you need a wide vocabulary and good control of grammar to express the same idea differently. In my first language, I can rephrase things almost automatically.", "✍️"),
      dq("How can you tell whether an online source is reliable enough to cite?", "I check who wrote it, when it was published and whether other sources support the information. Articles without an author or a date are usually less reliable.", "🔍"),
    ],
    writingPrompt: "Read a short news article in English and write a 150-word summary of it, paraphrasing the main points, using at least four different reporting verbs and citing the source.",
    speakingPrompt: "For two minutes, report the main argument of an article or talk you have recently read or heard, using phrases such as 'According to…', 'The author argues that…' and 'As she points out…'.",
  },

  "c1-17": {
    levelId: LEVEL,
    levelLabel: LABEL,
    lessonNumber: 17,
    title: "Reaching an agreement",
    description: "Negotiate effectively in English: make proposals and counteroffers, set conditions, refuse politely and reach an agreement both sides accept.",
    vocabulary: [
      v("compromise", "an agreement in which each side gives up something", "After a long discussion, we reached a compromise on the price.", "⚖️", "حل وسط"),
      v("concession", "something you give or allow in order to reach agreement", "The supplier made a concession by offering free delivery.", "🎁", "تنازل"),
      v("counteroffer", "an offer made in reply to another offer", "They rejected our price and made a counteroffer of 180,000 pounds.", "↩️", "عرض مضاد"),
      v("common ground", "interests or opinions that both sides share", "Let's start by finding some common ground before we discuss the details.", "🤝", "أرضية مشتركة"),
      v("bottom line", "the lowest price or minimum condition you will accept", "Our bottom line is 200 pounds per unit; we can't go any lower.", "📉", "الحد الأدنى المقبول"),
      v("win-win", "good for both sides", "Paying in advance for a discount is a win-win arrangement.", "🏅", "مربح للطرفين"),
      v("meet someone halfway", "accept a compromise between two positions", "You want 300 and we offered 200, so let's meet halfway at 250.", "🛣️", "يلتقي معه في منتصف الطريق"),
      v("deal-breaker", "an issue that would make you reject an agreement", "Late delivery is a deal-breaker for us because the hotel reopens soon.", "🛑", "شرط حاسم يُفشل الاتفاق"),
      v("leverage", "power to influence the other side in a negotiation", "As their biggest customer, we have considerable leverage.", "🏋️", "ورقة ضغط"),
      v("terms", "the conditions of an agreement or contract", "Please read the terms carefully before you sign.", "📃", "شروط"),
      v("tentative", "not yet final or certain", "We have a tentative agreement, but the managers still need to approve it.", "✏️", "مبدئي"),
      v("reach a consensus", "arrive at an agreement that everyone accepts", "The committee finally reached a consensus after three meetings.", "🗳️", "يتوصل إلى توافق"),
    ],
    dialogue: [
      d("Karim", "Thank you for meeting me, Mariam. I was hoping we could finalise the terms for the new towels today."),
      d("Mariam", "So was I. Our main concern is the price. Two hundred and fifty pounds per towel is above our budget."),
      d("Karim", "I understand. What figure did you have in mind?"),
      d("Mariam", "We were thinking closer to two hundred, given that we're ordering three thousand pieces."),
      d("Karim", "I'm afraid that's not something we could accept. Cotton prices have risen sharply this year."),
      d("Mariam", "Then perhaps we can meet halfway. Would you consider two hundred and twenty-five if we paid in advance?"),
      d("Karim", "That's an interesting counteroffer. If you could also consider us first for your spring order, we'd be willing to accept it."),
      d("Mariam", "I can't promise a second order today, but I can agree to consider you first, provided the quality matches the samples."),
      d("Karim", "That's fair. Now, delivery. Our usual time is six weeks."),
      d("Mariam", "That might be a deal-breaker, I'm afraid. The hotel reopens in four weeks."),
      d("Karim", "Let me see. We could deliver half in four weeks and the rest two weeks later. Would that work?"),
      d("Mariam", "As long as the first batch covers all the guest rooms, yes. I think that works for both of us."),
      d("Karim", "Excellent. So we have a tentative agreement: two hundred and twenty-five pounds, payment in advance, delivery in two batches."),
      d("Mariam", "Agreed. I'll send you the written terms tomorrow so that our managers can confirm."),
    ],
    grammar: {
      title: "Negotiation language: tentative proposals and conditions",
      explanation:
        "Negotiators use tentative language so that they can explore options without committing too early. The past continuous and modal verbs make requests softer: 'I was hoping we could…', 'I was wondering whether you might…', 'Would you consider…?' The second conditional makes a proposal sound hypothetical and therefore easier to discuss: 'If you could pay in advance, we would be able to lower the price.' Conditional linkers such as 'as long as', 'provided (that)' and 'on condition that' attach a condition to a concession: 'We'd be willing to extend the deadline on condition that you cover the extra costs.' Polite refusals keep the conversation open: 'I'm afraid that's not something we could accept', 'I'm not sure we could go that far.' Common mistakes are using 'will' in the if-clause ('If you will give us a discount'), forgetting 'would' or 'will' in the main clause ('…we give you more orders'), and refusing bluntly with words like 'never' or 'impossible', which leave the other side nowhere to go.",
      examples: [
        ex("If you could commit to a larger order, we would be able to offer a discount.", "Second conditional: a hypothetical, flexible proposal."),
        ex("I was wondering whether you might reduce the delivery charge.", "Past continuous + 'might' makes a request more tentative."),
        ex("We can accept that price, provided that payment is made within 14 days.", "'Provided that' attaches a condition to a concession."),
        ex("As long as the quality is the same, we're happy to change suppliers.", "'As long as' = only if this condition is met."),
        ex("I'm afraid that would be difficult for us at this stage.", "A polite refusal that keeps the discussion open."),
        ex("Not: 'If you will pay early, we give a discount.' Correct: 'If you pay early, we'll give a discount.'", "Do not use 'will' in the if-clause; use it in the main clause."),
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      q("What is Mariam's main concern at the start?", ["The delivery time", "The price per towel", "The colour of the towels", "The quality of the samples"], 1),
      q("Why does Karim reject the price of two hundred pounds?", ["The order is too small.", "He wants payment in instalments.", "The hotel is closed.", "Cotton prices have risen sharply."], 3),
      q("What does Mariam offer in exchange for a price of 225 pounds?", ["Payment in advance", "A larger order now", "A longer delivery time", "Free advertising"], 0),
      q("How is the delivery problem solved?", ["The hotel delays its reopening.", "Mariam finds another supplier.", "The towels will be delivered in two batches.", "Karim delivers everything in two weeks."], 2),
    ],
    grammarExercises: [
      q("If you ___ pay in advance, we would be able to lower the price.", ["will", "would to", "could", "can to"], 2),
      q("Which is the most diplomatic way to reject an offer?", ["I'm afraid that's not something we could accept.", "No, that's impossible.", "That's a ridiculous offer.", "We will never accept that."], 0),
      q("We'd be willing to extend the deadline ___ that you cover the extra costs.", ["unless", "in case", "even if", "on condition"], 3),
      q("I ___ wondering whether you could offer a small discount.", ["am being", "was", "have", "did"], 1),
      q("Which sentence contains a mistake?", ["As long as you deliver on time, we'll pay the full price.", "Would you consider a longer contract?", "If you will give us a discount, we give you more orders.", "We could go a little lower if you ordered more."], 2),
      q("Would you ___ a two-year contract instead of one?", ["considering", "to consider", "considered", "consider"], 3),
    ],
    examQuestions: [
      q("Neither side got everything it wanted; the final agreement was a ___.", ["deal-breaker", "leverage", "bottom line", "compromise"], 3),
      q("The supplier made a ___ by reducing the delivery charge.", ["conception", "concession", "concentration", "confession"], 1),
      q("After hours of discussion, the committee finally ___ a consensus.", ["reached", "arrived", "came", "went"], 0),
      q("Let's focus on what we agree on and find some common ___.", ["floor", "earth", "ground", "land"], 2),
      q("They rejected our offer and made a ___ of 180,000 pounds.", ["counterattack", "counteroffer", "countdown", "counterpart"], 1),
      q("A guaranteed delivery date is essential for us; without it, there's no deal. It's a ___.", ["win-win", "tentative", "concession", "deal-breaker"], 3),
      q("We've agreed in principle, but the agreement is still ___ until the managers sign it.", ["tentative", "final", "permanent", "compulsory"], 0),
      q("The best deals are ___: both sides feel they have gained something.", ["lose-lose", "one-sided", "win-win", "take-it-or-leave-it"], 2),
    ],
    homeworkQuestions: [
      q("You want 300 and we offered 200. Why don't we meet ___ at 250?", ["halfway", "in the middle way", "half", "mid"], 0),
      q("Which phrase introduces a condition?", ["I'm afraid…", "To be honest…", "As long as…", "By the way…"], 2),
      q("Because we are their biggest customer, we have a lot of ___ in the negotiation.", ["average", "beverage", "coverage", "leverage"], 3),
      q("Before signing, read all the ___ and conditions carefully.", ["rules", "terms", "laws", "points"], 1),
    ],
    reading: {
      title: "Lessons from the Vegetable Stall",
      text: `Hassan Ibrahim has negotiated contracts worth millions of pounds for a large food company in Borg El Arab, but he says his most important lessons came from his grandmother, who sold vegetables in the market of Kafr El Sheikh for forty years. “She never once raised her voice,” he recalls, “and she almost never lost a customer.”

As a boy, Hassan spent summer mornings beside her stall, watching her bargain. What struck him was that she seemed to treat every negotiation as the beginning of a relationship rather than a battle. When a customer offered a price that was far too low, she would not refuse outright. Instead, she would smile and say something like, “If you took two kilos, I could do it for that.” The customer usually agreed, and both left feeling they had won something.

Years later, during his first major negotiation with a packaging supplier, Hassan forgot those lessons completely. Determined to impress his managers, he opened with an aggressive demand for a thirty per cent price cut and refused to discuss anything else. The supplier's representative listened politely, made one small concession and then stopped replying to his emails. The talks collapsed, and Hassan's company had to accept a more expensive supplier at short notice.

It was a painful lesson, but it led him to study negotiation seriously. He discovered that experienced negotiators share many of his grandmother's habits. They begin by looking for common ground: the goals both sides share, such as a reliable long-term relationship. They decide on their bottom line in advance, so that they know exactly when to walk away, but they rarely reveal it. And they make concessions conditionally, never giving something without asking for something in return. “Instead of saying 'OK, we'll pay more',” Hassan explains, “you say, 'We could pay a little more, provided that you guarantee delivery within two weeks.'”

Language, he believes, plays a surprisingly large role. Tentative phrases such as “I was wondering whether…” or “Would you consider…?” allow both sides to explore options without committing too early. Polite refusals like “I'm afraid that would be difficult for us” keep the conversation open, while a blunt “No” often ends it. Hassan now trains junior staff to avoid words like “never” and “impossible”, which, he says, “leave the other side nowhere to go”.

His approach is not about being soft. When a supplier recently tried to add hidden charges to a contract, Hassan made it clear that this was a deal-breaker. But he did so calmly, explained his reasons and proposed an alternative. Within a week, the two companies had reached an agreement that cut costs for both of them.

Hassan's grandmother is now ninety-one. When he told her that companies pay consultants to teach the skills she had used all her life, she laughed. “You don't need a consultant,” she said. “You need to remember that the person in front of you also wants to go home happy.”`,
      questions: [
        q("Where did Hassan's grandmother work?", ["In a factory in Borg El Arab", "In a market in Kafr El Sheikh", "In a packaging company", "In a supermarket in Alexandria"], 1),
        q("How did his grandmother usually respond to a very low offer?", ["She refused angrily.", "She ignored the customer.", "She asked another seller for advice.", "She proposed a condition, such as buying more."], 3),
        q("What did Hassan do in his first major negotiation?", ["He made an aggressive demand and refused to discuss anything else.", "He accepted the supplier's first offer.", "He asked his grandmother for help.", "He offered a long-term contract."], 0),
        q("What was the result of that negotiation?", ["The supplier cut its prices.", "Hassan was promoted.", "The talks failed and his company had to pay more elsewhere.", "The supplier gave a 30% discount."], 2),
        q("According to paragraph 4, why do experienced negotiators decide on their bottom line in advance?", ["To share it with the other side", "To impress their managers", "To open the negotiation", "To know when to walk away"], 3),
        q("What does Hassan mean by making concessions “conditionally”?", ["Giving something only if the other side gives something in return", "Giving concessions only at the very end", "Refusing all concessions", "Making concessions only in writing"], 1),
        q("Why does Hassan tell staff to avoid words like “never” and “impossible”?", ["They are grammatically incorrect.", "They sound too informal.", "They close down options for the other side.", "They are difficult to translate."], 2),
        q("What does paragraph 6 show about Hassan's approach?", ["It can be firm while remaining calm and constructive.", "It always gives suppliers what they want.", "It avoids difficult conversations.", "It relies on hidden charges."], 0),
        q("What is the tone of the grandmother's final comment?", ["Bitter", "Nervous", "Sarcastic and hostile", "Wise and gently humorous"], 3),
        q("What is the main idea of the text?", ["Markets are better places to work than companies.", "Effective negotiation depends on respect, conditions and careful language.", "Consultants are always unnecessary.", "Hassan's company is very successful."], 1),
      ],
    },
    listening: {
      transcript:
        "Hello, Ms Salma, this is Youssef from Delta Furniture returning your call about the office chairs. I've spoken to my manager, and we're willing to reduce the price to one thousand four hundred pounds per chair, as long as the order is for at least sixty chairs. We could also include free delivery to your Smouha office, provided that payment is made within fourteen days. Unfortunately, we can't extend the warranty beyond two years. Please let me know by Wednesday if these terms are acceptable, as the offer depends on our current stock.",
      questions: [
        q("What product is being negotiated?", ["Office desks", "Computers", "Office chairs", "Hotel furniture"], 2),
        q("What is the minimum order for the reduced price?", ["Sixty chairs", "Forty chairs", "One hundred chairs", "Fourteen chairs"], 0),
        q("What condition applies to free delivery?", ["The order must be for 100 chairs.", "Payment must be made within fourteen days.", "The office must be outside Alexandria.", "Salma must sign a two-year contract."], 1),
        q("Which request could Youssef NOT agree to?", ["A lower price", "Free delivery", "A faster delivery date", "A longer warranty"], 3),
        q("Why must Salma reply by Wednesday?", ["Youssef is going on holiday.", "Prices will rise next month.", "The offer depends on current stock.", "The manager is leaving the company."], 2),
      ],
    },
    discussionQuestions: [
      dq("Do you enjoy bargaining in markets? Why or why not?", "I enjoy it in places like Khan el-Khalili because it feels like a friendly game. However, I don't like bargaining when the seller is clearly poor and the price is already fair.", "🛍️"),
      dq("What makes a negotiation successful for both sides?", "A successful negotiation is one where both sides feel respected and get something important. Being flexible on small points often helps you protect what really matters.", "🤝"),
      dq("Is it better to make the first offer or to wait? Why?", "I think it is often better to make the first offer, because it sets the starting point for the discussion. However, you need to research the market first so that your offer is realistic.", "💼"),
    ],
    writingPrompt: "Write an email (180–220 words) to a supplier responding to a price offer. Make a counteroffer, propose at least two conditions and keep a polite, tentative tone throughout.",
    speakingPrompt: "Role-play a negotiation with a partner: one of you wants to rent a flat in Alexandria and the other is the owner. Agree on the rent, repairs and length of the contract.",
  },

  "c1-18": {
    levelId: LEVEL,
    levelLabel: LABEL,
    lessonNumber: 18,
    title: "Describing trends & data",
    description: "Describe and compare trends in graphs, charts and tables accurately, in the style required for IELTS Writing Task 1 and professional reports.",
    vocabulary: [
      v("fluctuate", "go up and down repeatedly", "Petrol prices fluctuated throughout the year.", "〰️", "يتذبذب"),
      v("plummet", "fall very quickly and suddenly", "Visitor numbers plummeted when the museum closed for repairs.", "📉", "ينخفض بشدة"),
      v("surge", "a sudden large increase; to increase suddenly", "There was a surge in online shopping during the holidays.", "🌊", "ارتفاع مفاجئ"),
      v("peak", "reach the highest point", "Sales peaked at 140,000 pounds in August.", "⛰️", "يبلغ الذروة"),
      v("level off", "stop rising or falling and stay at the same level", "After rising quickly, prices levelled off at around 30 pounds.", "➖", "يستقر"),
      v("steady", "gradual and regular", "The chart shows a steady increase in the number of graduates.", "📶", "مطّرد / ثابت"),
      v("proportion", "a part of a whole, often given as a percentage", "A large proportion of students travel to class by microbus.", "🥧", "نسبة"),
      v("marginally", "by a very small amount", "Unemployment fell marginally, from 7.2% to 7.0%.", "🤏", "بشكل طفيف"),
      v("respectively", "in the same order as the things already mentioned", "Rice and wheat exports were 3 and 5 million tonnes respectively.", "🔢", "على التوالي"),
      v("account for", "form a particular amount or part of something", "Women accounted for 60% of university graduates in 2023.", "📊", "يشكّل"),
      v("overall", "in general; considering everything", "Overall, the number of tourists doubled over the decade.", "🔭", "بشكل عام"),
      v("dramatic", "very sudden and large", "The graph shows a dramatic fall in sales in 2020.", "⚡", "حاد / كبير"),
    ],
    dialogue: [
      d("Laila", "Ahmed, can you check my description of this graph? It's the IELTS practice task about visitors to the museum."),
      d("Ahmed", "Sure. It shows visitor numbers from 2015 to 2024, right?"),
      d("Laila", "Yes. I wrote that numbers increased steadily from about 200,000 in 2015 to 350,000 in 2019."),
      d("Ahmed", "Good. Then what happened in 2020?"),
      d("Laila", "They plummeted to just under 50,000 because the museum was closed for several months."),
      d("Ahmed", "'Plummeted' is a great word there. Did you write 'decreased with' or 'decreased by'?"),
      d("Laila", "'By', I hope! After that, there was a dramatic surge, and numbers peaked at 420,000 in 2023."),
      d("Ahmed", "And in 2024?"),
      d("Laila", "They levelled off at around 410,000. Should I explain why the numbers changed?"),
      d("Ahmed", "No. In Task 1 you only describe the data. Don't give reasons that aren't shown in the chart."),
      d("Laila", "Oh, so I should delete the part about the museum closing."),
      d("Ahmed", "Exactly. And don't forget an overview: overall, visitor numbers roughly doubled over the period despite the sharp fall in 2020."),
      d("Laila", "What about the pie chart? Local and foreign visitors accounted for 70% and 30% respectively."),
      d("Ahmed", "Perfect use of 'respectively'. If you write like that in the exam, you'll get a good score."),
    ],
    grammar: {
      title: "Describing trends: verbs, nouns and prepositions",
      explanation:
        "Trends can be described with a verb + adverb ('Sales rose sharply') or with an adjective + noun ('There was a sharp rise in sales'). Useful verbs include rise, increase, grow, surge and peak for upward movement; fall, decrease, decline, drop and plummet for downward movement; and fluctuate, level off and remain stable for other patterns. Prepositions are essential: 'rose from 20% to 35%', 'rose by 15 percentage points', 'a rise of 15%', 'a rise in prices', 'stood at 40%' and 'peaked at 420,000'. Use the past simple for finished periods, the present perfect for changes up to now, and 'is expected/projected to' for forecasts. Approximate carefully with 'just over', 'nearly' and 'roughly', and compare with 'twice as many' or 'respectively'. Common mistakes are 'increased with 10%' (use 'by'), 'an increase of prices' (use 'in'), and confusing 'rise' (intransitive: prices rose) with 'raise' (transitive: the company raised prices). In IELTS Task 1, always include an overview and never explain causes that the data does not show.",
      examples: [
        ex("The number of visitors rose steadily from 200,000 to 350,000.", "Verb + adverb, with 'from … to …' for the start and end points."),
        ex("There was a dramatic fall in sales in 2020.", "Adjective + noun, with 'in' before the thing that changed."),
        ex("Unemployment fell by two percentage points.", "'By' shows the size of the change."),
        ex("Exports peaked at 2.4 million tonnes in 2022.", "'Peak at' gives the highest figure."),
        ex("The population is projected to reach 120 million by 2030.", "Passive + 'to' infinitive for forecasts."),
        ex("Not: 'The company rose its prices.' Correct: 'The company raised its prices.'", "'Raise' needs an object; 'rise' does not."),
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      q("What period does the graph cover?", ["2010 to 2020", "2015 to 2024", "2019 to 2023", "2020 to 2024"], 1),
      q("What happened to visitor numbers in 2020?", ["They peaked.", "They rose steadily.", "They levelled off.", "They fell sharply."], 3),
      q("Why does Ahmed tell Laila to delete the part about the museum closing?", ["Task 1 asks you to describe the data, not explain it.", "It was grammatically incorrect.", "The information was wrong.", "It made the answer too short."], 0),
      q("What percentage of visitors were foreign?", ["70%", "50%", "30%", "20%"], 2),
    ],
    grammarExercises: [
      q("Sales increased ___ 15% in the second quarter.", ["with", "of", "by", "at"], 2),
      q("There was a sharp ___ in the number of students.", ["rise", "raise", "rose", "risen"], 0),
      q("Prices fell ___ 40 pounds to 32 pounds.", ["between", "at", "in", "from"], 3),
      q("Which sentence is correct?", ["Unemployment raised dramatically.", "Unemployment rose dramatically.", "Unemployment rised dramatically.", "Unemployment was risen dramatically."], 1),
      q("Exports ___ at 2.4 million tonnes in 2022 and then began to fall.", ["levelled down", "plunged", "peaked", "fluctuated off"], 2),
      q("The population is ___ to reach 120 million by 2030.", ["projecting", "projection", "projects", "projected"], 3),
    ],
    examQuestions: [
      q("Petrol prices ___ throughout the year, going up and down almost every month.", ["levelled off", "peaked", "plummeted", "fluctuated"], 3),
      q("After years of growth, cinema attendance ___ in 2020, falling by 80%.", ["surged", "plummeted", "peaked", "levelled"], 1),
      q("Women ___ 60% of university graduates in 2023.", ["accounted for", "counted on", "accounted", "made from"], 0),
      q("Rice and wheat exports were 3 and 5 million tonnes ___.", ["respectful", "respectably", "respectively", "respective"], 2),
      q("The price rose only ___, from 100 to 102 pounds.", ["dramatically", "marginally", "sharply", "enormously"], 1),
      q("___, the number of tourists increased over the ten-year period.", ["Overly", "All over", "Overcome", "Overall"], 3),
      q("After rising quickly, sales ___ off at about 5,000 units a month.", ["levelled", "peaked", "steadied", "flattened up"], 0),
      q("Which phrase means “rose slowly but continuously”?", ["rose sharply", "fluctuated wildly", "rose steadily", "surged"], 2),
    ],
    homeworkQuestions: [
      q("There was a dramatic ___ in online shopping during the holidays.", ["surge", "surging", "surged", "surges"], 0),
      q("In 2010 the figure was 20%. By 2020 it was 40%. It ___ over the decade.", ["halved", "tripled", "doubled", "quartered"], 2),
      q("Which phrase describes 49.8% as an approximate figure?", ["exactly 49.8%", "precisely 49.8%", "only at 49.8%", "just under half"], 3),
      q("What should an IELTS Task 1 report always include?", ["Your personal opinion", "An overview of the main trends", "Reasons for every change", "A recommendation"], 1),
    ],
    reading: {
      title: "How Alexandria's Students Get to Class",
      text: `Every weekday morning, tens of thousands of students make their way across Alexandria to the university's faculties in Shatby, Moharram Bey and Smouha. But how they travel has changed considerably over the past decade, according to a survey carried out by the university's urban studies department, which questioned around 3,000 students in 2014, 2019 and 2024.

The most striking trend concerns microbuses, which have long been the backbone of student transport in the city. In 2014, they accounted for just over half of all journeys, at 52 per cent. By 2019, this figure had fallen marginally to 48 per cent, but over the following five years it plummeted to only 29 per cent. Over the same period, the use of ride-hailing apps rose from almost nothing in 2014 to 9 per cent in 2019, before surging to 24 per cent in 2024. In other words, nearly a quarter of students now reach class in a car booked on their phones.

The tram, by contrast, has shown remarkable stability. Its share fluctuated only slightly, between 14 and 16 per cent, across all three surveys, suggesting a loyal group of passengers who live along its route. Private cars followed a more gradual pattern, rising steadily from 8 per cent in 2014 to 11 per cent in 2019 and 13 per cent in 2024. Walking, meanwhile, fell from 17 per cent to 12 per cent and then levelled off at around 11 per cent.

Perhaps the most surprising figures relate to cycling. Although the numbers remain small, the proportion of students cycling to class rose fourfold, from 1 per cent in 2014 to 4 per cent a decade later. The researchers note that most cyclists lived within three kilometres of campus, and that cycling peaked during the spring months, when temperatures were mild.

Overall, the data show a clear shift away from shared transport towards more individual forms of travel. However, the report's authors are careful not to draw firm conclusions about the causes. Rising fuel prices, the growth of smartphone ownership and changes in where students live may all have played a role, they suggest, but the survey was not designed to measure these factors directly. “The numbers tell us what changed,” said Dr Nour El-Sayed, who led the study, “not why it changed. That is a question for further research.”

For students preparing for international exams such as IELTS, the report also offers a simple but valuable lesson. Describing data well means selecting the most significant trends, comparing figures accurately and resisting the temptation to explain changes that the data alone cannot explain.`,
      questions: [
        q("How many times was the survey carried out?", ["Once", "Three times", "Five times", "Every year"], 1),
        q("What share of journeys did microbuses account for in 2024?", ["52%", "48%", "24%", "29%"], 3),
        q("Which phrase best describes the use of ride-hailing apps between 2019 and 2024?", ["A sharp increase", "A slight fall", "A period of stability", "A gradual decline"], 0),
        q("In paragraph 2, “plummeted” means…", ["rose quickly", "stayed the same", "fell very sharply", "changed slightly"], 2),
        q("According to the article, what does the stability of tram use suggest?", ["The tram is too expensive.", "Students dislike the tram.", "The tram is faster than cars.", "It has loyal passengers who live along its route."], 3),
        q("What happened to walking between 2019 and 2024?", ["It rose sharply.", "It levelled off at around 11%.", "It doubled.", "It disappeared completely."], 1),
        q("How did cycling change between 2014 and 2024?", ["It halved.", "It doubled exactly.", "It rose fourfold.", "It stayed the same."], 2),
        q("Why are the researchers careful about explaining the causes?", ["The survey did not measure the causes directly.", "They do not trust their own data.", "The university asked them not to.", "The causes are already well known."], 0),
        q("What is Dr Nour's attitude to the data?", ["She thinks it is useless.", "She believes it proves that fuel prices caused the change.", "She is angry about the results.", "She sees it as showing change but not the reasons for it."], 3),
        q("What is the purpose of the final paragraph?", ["To advertise IELTS courses", "To link the report to the skills needed for describing data in exams", "To criticise students", "To summarise the cycling figures"], 1),
      ],
    },
    listening: {
      transcript:
        "Good afternoon. This slide shows our café's monthly sales over the past year. As you can see, sales rose steadily from January to April, reaching about 120,000 pounds. During Ramadan, in March and April, evening sales surged while daytime sales fell sharply. From May to July, figures fluctuated between 90,000 and 110,000 pounds. Sales then peaked in August at 140,000 pounds, mainly because of tourists, before dropping marginally in September. Overall, annual sales were fifteen per cent higher than the previous year, and we expect them to grow by a further ten per cent next year.",
      questions: [
        q("What does the slide show?", ["The number of customers", "Staff costs", "Monthly sales over the past year", "The prices of drinks"], 2),
        q("What happened to evening sales during Ramadan?", ["They surged.", "They fell sharply.", "They levelled off.", "They fluctuated."], 0),
        q("When did sales peak?", ["In April", "In August", "In September", "In December"], 1),
        q("What mainly caused the peak?", ["A new menu", "Ramadan", "Lower prices", "Tourists"], 3),
        q("How much does the speaker expect sales to grow next year?", ["Five per cent", "Fifteen per cent", "Ten per cent", "Twenty per cent"], 2),
      ],
    },
    discussionQuestions: [
      dq("Why do people often misread graphs and statistics?", "People often look only at the headline numbers and ignore the scale or the time period. Some graphs are also designed to exaggerate small changes, which can be misleading.", "📊"),
      dq("What trends have you noticed in how people in your city live or work?", "In my city, more people work online than five years ago. I have also noticed that delivery services have grown dramatically, especially for food.", "📈"),
      dq("Should newspapers explain the causes of trends or only report the numbers?", "I think they should discuss possible causes, but they must make clear what is proven and what is only a guess. Otherwise, readers may take speculation as fact.", "📰"),
    ],
    writingPrompt: "Write an IELTS Task 1–style report (at least 150 words) describing a line graph of your choice, such as changes in mobile phone use in Egypt from 2010 to 2024. Include an overview and accurate comparisons.",
    speakingPrompt: "For two minutes, describe how something in your life has changed over the last five years, such as your screen time or spending, using trend language like 'rose steadily' and 'levelled off'.",
  },
  "c1-19": {
    levelId: LEVEL,
    levelLabel: LABEL,
    lessonNumber: 19,
    title: "Reading between the lines",
    description: "Read critically: recognise what a text implies but does not state, notice bias, loaded language and omissions, and talk about implication accurately.",
    vocabulary: [
      v("imply", "suggest something without saying it directly", "Are you implying that I didn't do my share of the work?", "🤫", "يلمّح / يوحي"),
      v("infer", "reach a conclusion from evidence or hints", "From his silence, I inferred that the news was bad.", "🧠", "يستنتج"),
      v("implicit", "suggested but not expressed directly", "There was implicit criticism in her polite comments.", "🫥", "ضمني"),
      v("bias", "an unfair preference for or against one side", "The article showed a clear bias towards the company.", "↗️", "تحيّز"),
      v("connotation", "a feeling or idea that a word suggests beyond its basic meaning", "The word 'cheap' has a negative connotation, while 'affordable' sounds positive.", "🎨", "دلالة ضمنية"),
      v("so-called", "used to show you doubt that a name or description is correct", "The so-called expert had no qualifications at all.", "🙄", "ما يُسمّى"),
      v("omit", "leave something out, on purpose or by mistake", "The report omitted any mention of the safety problems.", "✂️", "يُغفل / يحذف"),
      v("subtext", "the hidden meaning beneath the words", "The subtext of the email was that the manager was unhappy.", "📝", "المعنى الضمني"),
      v("insinuate", "suggest something unpleasant in an indirect way", "He insinuated that I had copied his work.", "🐍", "يلمّح بسوء"),
      v("take something at face value", "accept something as it appears, without questioning it", "Don't take the advert at face value; check the small print.", "🎭", "يأخذ الشيء على ظاهره"),
      v("loaded language", "words chosen to create strong feelings and influence opinion", "Words like 'disaster' and 'invasion' are examples of loaded language.", "💣", "لغة مشحونة"),
      v("scrutinise", "examine something very carefully", "Journalists must scrutinise every claim before publishing it.", "🔎", "يدقّق في"),
    ],
    dialogue: [
      d("Omar", "Farida, read this statement from the shipping company. What do you think it actually means?"),
      d("Farida", "'We are pleased to announce a restructuring that will allow us to streamline our operations.' It sounds positive, but I suspect people are losing their jobs."),
      d("Omar", "That's what I inferred too. 'Streamline' often implies cutting staff, even though they never say so."),
      d("Farida", "And look at what they've omitted. There's nothing about how many employees are affected."),
      d("Omar", "Exactly. If the news were good, they'd give numbers. The silence is part of the message."),
      d("Farida", "The next line says the decision was made 'after careful consideration'. That's meant to sound responsible."),
      d("Omar", "True, but we shouldn't take it at face value. Every company says that."),
      d("Farida", "What about this phrase: 'the so-called crisis in global shipping'?"),
      d("Omar", "'So-called' insinuates that the crisis isn't real, or at least that it's exaggerated. That's loaded language."),
      d("Farida", "So they're implicitly blaming others for overreacting, while presenting themselves as calm and sensible."),
      d("Omar", "That's the subtext, yes. But we need evidence before we write that in our article."),
      d("Farida", "Agreed. Let's scrutinise their annual report and contact some of the staff for a comment."),
      d("Omar", "Good idea. Critical reading is only the first step; then we check the facts."),
    ],
    grammar: {
      title: "The language of implication and inference",
      explanation:
        "A writer or speaker implies; a reader or listener infers. 'Imply' takes a that-clause ('The report implies that costs will rise'), and 'infer' is usually followed by 'from' ('What can we infer from this paragraph?'). Implied meaning is often carried by small words: 'even' signals surprise ('Even the manager admitted…'), 'only' can make a number seem small or large, 'still' suggests that something should have changed, 'so-called' and quotation marks show doubt, and 'supposedly' or 'allegedly' distance the writer from a claim. Distancing structures such as 'It would appear that…' or 'This seems to suggest…' let a reader express an inference cautiously. To discuss implication, use phrases like 'The writer suggests that…', 'The word X hints at…' and 'It can be inferred that…'. Common mistakes are confusing the two verbs ('The writer infers that…' when you mean 'implies'), adding a wrong preposition ('infer to'), and stating an inference as a certain fact.",
      examples: [
        ex("By describing the plan as 'ambitious', the writer implies that it may fail.", "The writer implies; the word choice carries the hidden message."),
        ex("From the final paragraph, we can infer that the author disagrees.", "The reader infers; 'infer' is followed by 'from'."),
        ex("Even the company's own engineers questioned the design.", "'Even' shows that this is surprising and strengthens the criticism."),
        ex("The so-called improvements have made the service slower.", "'So-called' shows the writer doubts that they are improvements."),
        ex("It would appear that the figures were revised before publication.", "A distancing structure for a cautious inference."),
        ex("Not: 'What can you infer to from this?' Correct: 'What can you infer from this?'", "'Infer' takes 'from', never 'to'."),
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      q("What does Farida suspect the statement is really about?", ["A new ship", "Job losses", "Higher salaries", "A merger with a bank"], 1),
      q("What information does the company omit?", ["The date of the decision", "The company's name", "The type of ships", "How many employees are affected"], 3),
      q("What does Omar think “so-called” suggests?", ["That the crisis is not real or is exaggerated", "That the crisis is very serious", "That the company caused the crisis", "That the crisis is over"], 0),
      q("What do Farida and Omar decide to do before writing their article?", ["Publish their opinion immediately", "Ask their teacher to write it", "Check the facts in the annual report and with staff", "Ignore the statement"], 2),
    ],
    grammarExercises: [
      q("From the manager's silence, I ___ that the news was bad.", ["implied", "insinuated", "inferred", "omitted"], 2),
      q("Are you ___ that I'm not telling the truth?", ["implying", "inferring", "inferring to", "implicating to"], 0),
      q("The ___ “expert” had no qualifications at all.", ["so-call", "such-called", "so-calling", "so-called"], 3),
      q("“Even the manager admitted that the plan had problems.” What does “even” imply?", ["The manager always criticises plans.", "We would not expect the manager to admit problems.", "The manager wrote the plan alone.", "Everyone else agreed with the plan."], 1),
      q("It ___ that the figures were changed before publication.", ["appears to be", "is appearing", "would appear", "appeared that it"], 2),
      q("Which sentence uses “infer” correctly?", ["The writer infers that the policy failed.", "She inferred me that she was angry.", "What do you infer to from this text?", "What can we infer from the final paragraph?"], 3),
    ],
    examQuestions: [
      q("The word “cheap” has a negative ___, while “affordable” sounds positive.", ["denotation", "definition", "translation", "connotation"], 3),
      q("Don't take the advert at face ___; check the small print.", ["price", "value", "level", "worth"], 1),
      q("A good reader notices what a text ___ as well as what it says.", ["omits", "admits", "emits", "permits"], 0),
      q("The article showed a clear ___ towards one side of the debate.", ["bios", "basis", "bias", "base"], 2),
      q("There was ___ criticism of the management in her speech, although she never mentioned them directly.", ["explicit", "implicit", "implied to", "imply"], 1),
      q("Journalists must ___ every claim before publishing it.", ["scratch", "scramble", "scrape", "scrutinise"], 3),
      q("Words like “disaster” and “invasion” are examples of ___ language.", ["loaded", "loading", "unloaded", "load"], 0),
      q("He didn't say it directly, but he ___ that I had copied his work.", ["inferred", "deduced", "insinuated", "omitted"], 2),
    ],
    homeworkQuestions: [
      q("The hidden meaning beneath what people actually say is called the ___.", ["subtext", "subtitle", "subject", "substance"], 0),
      q("Complete the rule: a speaker ___; a listener ___.", ["infers / implies", "omits / admits", "implies / infers", "insinuates / scrutinises"], 2),
      q("“The hotel is only ten minutes from the beach.” What does “only” suggest?", ["The writer thinks ten minutes is too far.", "The beach is closed.", "The hotel is old.", "The writer thinks ten minutes is close."], 3),
      q("Which question is most useful for critical reading?", ["How many words does the text have?", "What does the writer want me to believe, and why?", "What font is used?", "Is the title long?"], 1),
    ],
    reading: {
      title: "What the Email Didn't Say",
      text: `On her third Thursday at a marketing agency in Gleem, Salma received an email from her manager, Mr Karim. She read it twice on the tram home, and both times it seemed entirely positive.

“Dear Salma,” it began. “Thank you for your enthusiasm in this week's client meeting. Your energy is a real asset to the team. Going forward, you may wish to consider allowing more senior colleagues to lead discussions with clients, at least until you are more familiar with our accounts. I have attached details of our internal presentation course, which many new staff have found helpful. Best regards, Karim.”

Salma forwarded it to her friend Mariam, who had worked in the same industry for ten years, with a single line: “He likes me!” Mariam's reply arrived within minutes and was considerably less cheerful. “Can we talk? I don't think this email means what you think it means.”

Over coffee the next morning, Mariam went through the message sentence by sentence. The word “enthusiasm”, she pointed out, is a compliment that managers often use when they cannot praise someone's judgement. “Your energy is a real asset” sounded warm, but it said nothing about the quality of Salma's ideas. The key sentence, Mariam argued, was the third one. “You may wish to consider” is the language of a request, not a suggestion; managers rarely “wish” you to consider anything unless they want you to do it. And “allowing more senior colleagues to lead” implied, without stating it, that Salma had spoken too much in front of the client.

Salma was not convinced at first. “You're reading too much into it,” she protested. “He even sent me a course to help me.” Mariam smiled. “Exactly. He didn't send it to everyone. He sent it to you.” She added that what the email omitted was just as revealing as what it included. There was no mention of any specific contribution Salma had made, no reference to the client's reaction and no invitation to the next meeting.

Gradually, Salma replayed the meeting in her mind. She remembered interrupting a senior colleague to suggest a new slogan, and the brief silence that had followed. She remembered the client glancing at Mr Karim. At the time, she had taken these moments as signs of interest. Now she wondered whether they had meant something else entirely.

That afternoon she knocked on her manager's door, thanked him for the email and asked directly whether she had spoken out of turn. Mr Karim looked relieved. He admitted that the client had been slightly uncomfortable but said that her ideas had been good, and that the course was meant to help her present them at the right moment. The conversation lasted ten minutes and, Salma later said, taught her more than her entire degree.

She still keeps the email. Not, she says, because it was a warning, but because it reminds her that polite language is often a kindness, and that understanding it requires listening to the silence between the words.`,
      questions: [
        q("Where was Salma when she first read the email?", ["At her desk", "On the tram home", "In a client meeting", "In a café"], 1),
        q("How did Salma first interpret the email?", ["As a warning", "As a request to resign", "As an invitation", "As entirely positive praise"], 3),
        q("According to Mariam, when do managers often praise “enthusiasm”?", ["When they cannot praise someone's judgement", "When they want to give the highest compliment", "When they plan to promote someone", "When clients ask them to"], 0),
        q("What did Mariam think “You may wish to consider” really meant?", ["A completely free choice", "An invitation to a social event", "A polite request that Salma should do something", "A sign that Mr Karim was unsure"], 2),
        q("What did Mariam find revealing about what the email omitted?", ["It forgot to mention her salary.", "It had no greeting.", "It did not mention the course.", "It did not mention any specific contribution by Salma."], 3),
        q("What did Salma remember after thinking about the meeting?", ["She had arrived late.", "She had interrupted a senior colleague.", "The client had praised her.", "She had said nothing at all."], 1),
        q("How did Mr Karim react when Salma asked him directly?", ["He was angry.", "He denied everything.", "He seemed relieved.", "He ignored her."], 2),
        q("What can we infer about Mr Karim's original email?", ["He was trying to correct Salma gently and politely.", "He wanted Salma to leave the company.", "He had not attended the meeting.", "He sent it to Salma by mistake."], 0),
        q("In the last paragraph, “listening to the silence between the words” refers to…", ["ignoring emails", "speaking less in meetings", "enjoying a quiet office", "noticing what is implied but not said"], 3),
        q("What is the main message of the story?", ["Managers should never send emails.", "Understanding implied meaning can help us respond wisely.", "Friends always know best.", "Training courses are useless."], 1),
      ],
    },
    listening: {
      transcript:
        "Next time you see an advert, try this simple test. Look for the words that sound impressive but promise nothing. 'Up to fifty per cent off' may mean that only one item is half price. 'Helps reduce' doesn't tell you by how much. 'Clinically tested' doesn't say what the results were. And a product that is 'new and improved' implies that the old one wasn't very good, though no one ever says so. None of this is dishonest, exactly. But advertisers rely on us filling the gaps with our own optimism. A critical reader leaves those gaps empty until the evidence fills them.",
      questions: [
        q("What is the speaker's main topic?", ["How to design adverts", "Prices in shops", "Hidden implications in advertising language", "Medical research"], 2),
        q("What can “up to fifty per cent off” really mean, according to the speaker?", ["Perhaps only one item is half price.", "Everything is half price.", "Prices will rise soon.", "The shop is closing."], 0),
        q("What does “new and improved” imply?", ["The product is cheaper.", "The old product was not very good.", "The product is natural.", "The product was tested on people."], 1),
        q("According to the speaker, what do advertisers rely on?", ["Us reading the small print", "Us complaining", "Us comparing prices", "Us filling the gaps with optimism"], 3),
        q("What does the speaker advise critical readers to do?", ["Never buy anything advertised", "Trust products that are clinically tested", "Wait for evidence before assuming the best", "Ask friends for advice"], 2),
      ],
    },
    discussionQuestions: [
      dq("Can you think of a time when you misunderstood someone's implied meaning?", "Yes, once a friend said 'I'm fine' in a cold voice, and I believed it. Later I realised my friend was upset and expected me to ask more questions.", "💭"),
      dq("Are people in Egypt generally direct or indirect when giving criticism?", "I think many Egyptians are quite indirect, especially with older people or managers. We often use jokes or polite phrases so that nobody is embarrassed.", "🗨️"),
      dq("Why is critical reading important in the age of social media?", "Because posts are short and emotional, it is easy to accept them without thinking. Critical reading helps us notice bias, missing information and loaded language before we share something.", "📲"),
    ],
    writingPrompt: "Find a short advert, press release or social media post and write a 200-word analysis of what it implies but does not state, commenting on loaded language and anything that has been omitted.",
    speakingPrompt: "For two minutes, explain to a partner the hidden meaning of a polite phrase people often use at work or in daily life in Egypt, such as 'We'll see' or 'Let's talk later'.",
  },

  "c1-20": {
    levelId: LEVEL,
    levelLabel: LABEL,
    lessonNumber: 20,
    title: "Review: Advanced communicator",
    description: "Review and combine the key C1 structures, including cleft sentences, inversion, hedging, participle clauses and the subjunctive, to communicate with precision and confidence.",
    vocabulary: [
      v("articulate", "able to express ideas clearly and effectively", "She is an articulate speaker who can explain complex ideas simply.", "🎙️", "فصيح / يعبّر بوضوح"),
      v("nuance", "a very small difference in meaning, tone or feeling", "Good translators notice every nuance in the original text.", "🎚️", "فارق دقيق"),
      v("coherent", "logical and well organised, so that it is easy to follow", "Your essay is much more coherent now that each paragraph has one main idea.", "🧩", "مترابط / متماسك"),
      v("concise", "short and clear, without unnecessary words", "Please keep your answers concise; we only have ten minutes.", "✂️", "موجز"),
      v("tactful", "careful not to upset or offend people", "It was tactful of him to give the feedback in private.", "🕊️", "لبق"),
      v("convey", "communicate an idea or feeling", "Her face conveyed exactly how she felt about the news.", "📨", "ينقل (معنى)"),
      v("elaborate", "explain something in more detail", "Could you elaborate on your second point, please?", "➕", "يشرح بالتفصيل"),
      v("clarify", "make something easier to understand", "Let me clarify what I meant by 'soon'.", "💡", "يوضّح"),
      v("rapport", "a friendly relationship in which people understand each other", "The new teacher quickly built a good rapport with her students.", "🤗", "علاقة ودّية وتفاهم"),
      v("fluency", "the ability to speak or write a language smoothly and easily", "Reading every day has improved my fluency in English.", "🌊", "الطلاقة"),
      v("register", "the level of formality of language in a particular situation", "Using slang in a job application is a mistake of register.", "👔", "مستوى اللغة"),
      v("eloquent", "speaking or writing in a beautiful and persuasive way", "The guest speaker gave an eloquent speech at the opening of the library.", "🌟", "بليغ"),
    ],
    dialogue: [
      d("Nour", "Youssef, your interview is tomorrow, isn't it? How are you feeling?"),
      d("Youssef", "Nervous, to be honest. What worries me most is the presentation at the start."),
      d("Nour", "Never have I seen you so well prepared, though. You practised it five times yesterday!"),
      d("Youssef", "I know. I was going to practise again tonight, but maybe I should rest instead."),
      d("Nour", "Arguably, rest is more important now. Provided that you know your main points, you'll be fine."),
      d("Youssef", "Having read the company's annual report, I think I understand their priorities."),
      d("Nour", "Good. It's said that they value candidates who are concise and can convey complex ideas simply."),
      d("Youssef", "Then I should cut some slides. Honestly, I needn't have included all those statistics."),
      d("Nour", "Keep two or three. And make sure your answers are coherent: point, example, result."),
      d("Youssef", "What if they ask about my weaknesses? I don't want to beat around the bush."),
      d("Nour", "Be tactful but honest. Say what you're working on, then elaborate on how you're improving."),
      d("Youssef", "It's essential that I build rapport early, too. First impressions matter."),
      d("Nour", "Exactly. Smile, listen carefully, and if a question is unclear, ask them to clarify it."),
      d("Youssef", "Thanks, Nour. Whatever happens, this course has made me a far more confident communicator."),
    ],
    grammar: {
      title: "C1 review: structures for precise and confident communication",
      explanation:
        "At C1 level, grammar is a tool for emphasis, tone and precision. Cleft sentences focus attention ('What I need is time'; 'It was Nour who helped me'). Negative inversion adds drama in formal or rhetorical language and needs an auxiliary ('Never have I seen…', 'Not once did she look at her notes'). Alternatives to 'if' set conditions ('provided that', 'as long as', 'supposing'). The future in the past describes plans that changed ('I was going to call you'). Participle clauses make writing concise ('Having finished the report, she left'). 'Needn't have' + past participle criticises an unnecessary action that was done. Impersonal passives and hedging create distance and caution ('It is believed that…', 'Arguably…', 'It would seem that…'). The subjunctive states formal requirements ('It is essential that he be on time'). Common mistakes are inverting without an auxiliary ('Never I have seen'), confusing 'needn't have done' (it was done) with 'didn't need to do' (usually not done), and hedging so much that the message disappears.",
      examples: [
        ex("What impressed the panel most was her clear structure.", "Cleft sentence with 'What…' to focus on the key information."),
        ex("Rarely have I heard such an eloquent speech.", "Negative inversion: adverb + auxiliary + subject."),
        ex("Having read the brief, Youssef cut three slides.", "Perfect participle clause for an earlier action."),
        ex("You needn't have printed the slides; the room has a screen.", "'Needn't have' + past participle: unnecessary, but done."),
        ex("It would seem that the new approach is more effective.", "Hedging to present a claim cautiously."),
        ex("Not: 'Never I have seen such a mess.' Correct: 'Never have I seen such a mess.'", "Inversion needs the auxiliary before the subject."),
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      q("What worries Youssef most about the interview?", ["The salary discussion", "The presentation at the start", "Meeting the manager", "The written test"], 1),
      q("What does Nour suggest Youssef do tonight?", ["Practise five more times", "Read the annual report again", "Write new slides", "Rest instead of practising again"], 3),
      q("What does Youssef decide to change in his presentation?", ["Cut some of the statistics", "Add more slides", "Speak more slowly", "Remove his introduction"], 0),
      q("What advice does Nour give about a question on weaknesses?", ["Avoid the question completely.", "Say that he has no weaknesses.", "Be tactful but honest and explain how he is improving.", "Change the subject politely."], 2),
    ],
    grammarExercises: [
      q("Never ___ such a clear presentation.", ["I have seen", "I saw", "have I seen", "I had seen"], 2),
      q("___ I need now is a good night's sleep.", ["What", "That", "Which", "It"], 0),
      q("You ___ brought food; there was plenty at the party.", ["didn't need bring", "mustn't have", "couldn't have", "needn't have"], 3),
      q("___ the report, she sent it to her manager.", ["Finished", "Having finished", "Being finish", "To have finishing"], 1),
      q("It ___ that the company will open a new branch next year.", ["believes", "is believing", "is believed", "believed"], 2),
      q("You can borrow my car ___ you return it by six.", ["otherwise", "unless", "supposing not", "provided that"], 3),
    ],
    examQuestions: [
      q("She is an ___ speaker who can explain complex ideas clearly.", ["artificial", "artistic", "arctic", "articulate"], 3),
      q("Please keep your answer ___; we only have two minutes.", ["concrete", "concise", "concerned", "conceited"], 1),
      q("The teacher asked me to ___ on my answer by giving examples.", ["elaborate", "eliminate", "evaporate", "illuminate"], 0),
      q("Good translators understand every ___ of meaning in a text.", ["nuisance", "number", "nuance", "notion"], 2),
      q("I ___ to call you yesterday, but I forgot.", ["am going", "was going", "will go", "have gone"], 1),
      q("It is essential that every candidate ___ on time.", ["arrives", "arrived", "will arrive", "arrive"], 3),
      q("Sales ___ sharply in 2020 before recovering the following year.", ["plummeted", "peaked", "levelled off", "surged up"], 0),
      q("Using slang in a formal letter is a mistake of ___.", ["rapport", "fluency", "register", "nuance"], 2),
    ],
    homeworkQuestions: [
      q("A ___ person avoids upsetting others when giving bad news.", ["tactful", "tactless", "tactical", "tasteful"], 0),
      q("Which sentence uses hedging?", ["This is the best solution.", "The plan will fail.", "It would seem that the plan has some weaknesses.", "Everyone knows the plan is wrong."], 2),
      q("Could you ___ what you mean by “soon”?", ["clear", "clearly", "clearance", "clarify"], 3),
      q("We had a strong ___ with the client from the very first meeting.", ["report", "rapport", "repertoire", "reporter"], 1),
    ],
    reading: {
      title: "Seven Minutes",
      text: `Laila Mahmoud had been asked to speak for exactly seven minutes. The occasion was the closing ceremony of a regional tourism conference in Alexandria, and the audience of three hundred included hotel managers, officials and guests from twelve countries. What frightened her most was not the size of the audience but the language. Five years earlier, she had barely been able to order a meal in English.

Her journey had begun almost by accident. Working as a receptionist at a small hotel in Mandara, she had often been embarrassed when foreign guests asked questions she could not answer. Several times she was going to enrol in an evening course, but each time work got in the way. Only when a guest left a review describing her as “kind but difficult to understand” did she finally sign up.

The early lessons were humbling. Having spent years memorising grammar rules at school, Laila discovered that she could recite them perfectly but rarely use them in conversation. Her teacher, a patient man named Mr Hassan, insisted that she speak in every lesson, however many mistakes she made. Gradually, her confidence grew. By the end of her second year, she was handling complaints, negotiating with tour operators and writing reports for the hotel's owners.

It was at the advanced level, however, that she began to notice the details that separate competent speakers from truly articulate ones. She learned that the same idea could be expressed in many registers, from a casual chat to a formal proposal. She learned to hedge her claims when the evidence was uncertain, to use cleft sentences and inversion for emphasis, and to read between the lines of polite emails. Above all, she learned that fluency is not about speaking quickly but about conveying meaning clearly, with every nuance in place.

Now, standing backstage, she wondered whether any of it would be enough. Her first draft of the speech had been almost twice the permitted length. She needn't have included half the statistics, Mr Hassan had told her, because the audience would remember stories rather than numbers. She had rewritten it three times, cutting it until it was concise, coherent and, she hoped, memorable.

When her name was called, she walked to the microphone, paused and began: “What I want to talk about today is not tourism. It is welcome.” The room fell silent. She told the story of the guest's review, of the evening classes and of the moment, two years later, when the same guest returned and spent twenty minutes chatting with her at reception. Not once did she look at her notes.

The applause lasted longer than she had expected. Afterwards, a hotel manager from Greece approached her and asked where she had studied. Laila smiled and told him. Then, with characteristic tact, she added that the most important lesson had not been in any textbook: provided that you are willing to make mistakes in public, you can eventually learn to speak with confidence anywhere.`,
      questions: [
        q("How long was Laila's speech supposed to be?", ["Five minutes", "Seven minutes", "Ten minutes", "Twenty minutes"], 1),
        q("What finally made Laila sign up for an English course?", ["Her manager ordered her to.", "She lost her job.", "A friend recommended it.", "A guest's review described her as difficult to understand."], 3),
        q("What did Laila discover in her early lessons?", ["She knew grammar rules but could rarely use them in conversation.", "She had forgotten all her grammar.", "She was better than the other students.", "She preferred writing to speaking."], 0),
        q("In paragraph 4, “articulate” is closest in meaning to…", ["nervous", "fast", "able to express ideas clearly", "highly educated"], 2),
        q("According to paragraph 4, what is fluency really about?", ["Speaking quickly", "Knowing many idioms", "Always using formal language", "Conveying meaning clearly"], 3),
        q("What did Mr Hassan say about her first draft?", ["She should add more statistics.", "The audience would remember stories rather than numbers.", "It needed to be longer.", "She should read it from her notes."], 1),
        q("Which structure does Laila use in her opening line?", ["A rhetorical question", "Negative inversion", "A cleft sentence", "A conditional"], 2),
        q("What does “Not once did she look at her notes” suggest?", ["She was well prepared and confident.", "She had lost her notes.", "She could not read them.", "She forgot her speech."], 0),
        q("What can we infer about the guest who returned?", ["The guest complained again.", "The guest worked at the conference.", "The guest was Mr Hassan.", "The guest noticed how much Laila's English had improved."], 3),
        q("What is the main message of the final paragraph?", ["Textbooks are useless.", "Being willing to make mistakes is key to becoming a confident speaker.", "Hotels in Greece are better.", "Only advanced grammar matters."], 1),
      ],
    },
    listening: {
      transcript:
        "Congratulations to everyone completing the C1 course this term. Over the past months, you've learned to emphasise ideas with inversion and cleft sentences, to soften claims with careful hedging, and to persuade, negotiate and report other people's views accurately. Next Thursday at six, we're holding a short ceremony at the school, where each of you will give a two-minute talk on a topic of your choice. Certificates will be handed out afterwards. If you're interested in the C2 course, which starts in February, please speak to the office by the end of this month, as places are limited.",
      questions: [
        q("Who is the message for?", ["New students", "Parents", "Students completing the C1 course", "Teachers"], 2),
        q("When is the ceremony?", ["Next Thursday at six", "This Friday at five", "Next month", "In February"], 0),
        q("What will each student do at the ceremony?", ["Take a written exam", "Give a two-minute talk", "Perform a play", "Interview a teacher"], 1),
        q("When does the C2 course start?", ["Next Thursday", "This month", "In March", "In February"], 3),
        q("Why should interested students contact the office soon?", ["The price will rise.", "The office will close.", "Places are limited.", "The course might be cancelled."], 2),
      ],
    },
    discussionQuestions: [
      dq("What has been the most useful thing you have learned at C1 level?", "The most useful thing has been learning to change my register depending on the situation. I now feel comfortable writing a formal email and chatting informally on the same day.", "🎓"),
      dq("What does it mean to be a truly good communicator?", "A good communicator listens carefully, adapts to the audience and expresses ideas clearly and tactfully. Grammar and vocabulary matter, but empathy matters just as much.", "🗣️"),
      dq("What are your goals for your English after this course?", "My next goal is to read more academic articles and prepare for the C2 level. I also want to give presentations at work without relying on notes.", "🎯"),
    ],
    writingPrompt: "Write a formal letter (220–260 words) applying for a job that requires excellent English. Use at least five C1 structures, such as inversion, a cleft sentence, a participle clause, hedging and the subjunctive.",
    speakingPrompt: "Give a three-minute speech about your journey learning English, using a cleft sentence, a negative inversion, a hedge and a persuasive call to action.",
  },
};

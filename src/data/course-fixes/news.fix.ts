import type { LessonData } from "../lessons";

export const newsFix: Record<string, LessonData> = {
  "news-1": {
    levelId: "news",
    levelLabel: "English through News",
    lessonNumber: 1,
    title: "Welcome to the News",
    description: "Your first step into English news: how news websites and newspapers are organised, key words such as article, reporter, source, breaking news and update, and the prepositions we use with news (on TV, in the newspaper, at the top of the page).",
    vocabulary: [
      { word: "Article", meaning: "A piece of writing about one topic in a newspaper, magazine or on a website", example: "I read a short article about saving water at home.", emoji: "📄", arabic: "مقال / مقالة" },
      { word: "Reporter", meaning: "A person whose job is to find information about events and tell people about them in the news", example: "The reporter spoke to passengers at the train station.", emoji: "🎙️", arabic: "مراسل / مراسلة" },
      { word: "Source", meaning: "The person, document or organisation that gives information to a reporter", example: "A good reporter always checks the source of a story.", emoji: "🔎", arabic: "مصدر (المعلومة)" },
      { word: "Breaking news", meaning: "Very new and important news that is reported while it is happening", example: "The channel stopped the film to show breaking news.", emoji: "🚨", arabic: "خبر عاجل" },
      { word: "Update", meaning: "New information that is added to a story that was reported earlier", example: "The website posted an update at 6 p.m. with more details.", emoji: "🔄", arabic: "تحديث / آخر المستجدات" },
      { word: "Section", meaning: "One part of a newspaper or news website about one subject, such as sport or business", example: "My father always reads the sports section first.", emoji: "🗂️", arabic: "قسم / باب (في الجريدة أو الموقع)" },
      { word: "Front page", meaning: "The first page of a newspaper, where the most important stories appear", example: "The team's big win was on the front page of every newspaper.", emoji: "🗞️", arabic: "الصفحة الأولى" },
      { word: "Story", meaning: "A news report about one event or situation", example: "This story is about a new hospital in Tanta.", emoji: "📖", arabic: "خبر / قصة إخبارية" },
      { word: "Editor", meaning: "The person who decides what goes into a newspaper or news programme and checks the writing", example: "The editor asked the reporter to make the article shorter.", emoji: "✏️", arabic: "محرر / رئيس التحرير" },
      { word: "Eyewitness", meaning: "A person who saw an event happen and can describe it", example: "An eyewitness told the reporter that the bus stopped suddenly.", emoji: "👀", arabic: "شاهد عيان" },
      { word: "Latest", meaning: "The newest; the most recent", example: "Click here for the latest news about the weather in Alexandria.", emoji: "🆕", arabic: "أحدث / آخر" },
      { word: "Media", meaning: "TV, radio, newspapers and the internet, when we think of them as ways of giving news to people", example: "The story was in all the media: TV, radio and newspapers.", emoji: "📡", arabic: "وسائل الإعلام" },
    ],
    dialogue: [
      { speaker: "Omar", text: "Mariam, my manager says I should read the news in English. But where do I start?" },
      { speaker: "Mariam", text: "Start with a news website. Look at the top of the page. You'll see sections like World, Business, Sport and Technology." },
      { speaker: "Omar", text: "I love football, so I'll look in the sports section first." },
      { speaker: "Mariam", text: "Good idea. Read about things you already know. Look, there's an article on this site about last night's match." },
      { speaker: "Omar", text: "And who wrote it?" },
      { speaker: "Mariam", text: "The reporter's name is at the top, just under the title." },
      { speaker: "Omar", text: "What does this red sign, 'Breaking News', mean?" },
      { speaker: "Mariam", text: "It means something important is happening right now. The first report is often short, and the website adds updates later." },
      { speaker: "Omar", text: "So the story can change during the day?" },
      { speaker: "Mariam", text: "Exactly. That's why good reporters tell you their sources, for example 'the hospital said' or 'an eyewitness told us'." },
      { speaker: "Omar", text: "Yesterday I saw a strange story on social media, but it wasn't on the TV news." },
      { speaker: "Mariam", text: "Then be careful. Check if a trusted news website has the same story before you believe it or share it." },
      { speaker: "Omar", text: "OK. Every morning on the tram, I'll read two short articles on my phone." },
      { speaker: "Mariam", text: "Perfect. And in the evening, listen to the news on the radio. Your listening will improve too." },
    ],
    grammar: {
      title: "Prepositions with News and Media: on TV, in the newspaper, at the top",
      explanation:
        "We use different prepositions to say where we find news. Use ON for screens, broadcasts and the internet: on TV, on the radio, on the news, on a website, on social media, on my phone, and also on page 3 and on the front page. Use IN for printed things and parts of them: in the newspaper, in a magazine, in an article, in the sports section. Use AT for positions on a page (at the top, at the bottom) and for clock times (at 9 o'clock). A common mistake is 'I saw it in the TV'. We say 'on TV', with no 'the'. Also say 'in the newspaper', not 'on the newspaper'.\nنصيحة: في العربية نقول «في التلفزيون» و«في الجريدة»، لكن في الإنجليزية نقول on TV و in the newspaper.",
      examples: [
        { sentence: "I watch the news on TV every evening.", note: "on + TV (no 'the' before TV)" },
        { sentence: "There's a long article about the new bridge in today's newspaper.", note: "in + a printed newspaper or magazine" },
        { sentence: "The weather forecast is in the local section, on page 6.", note: "in + a section; on + a page" },
        { sentence: "Look at the top of the page for the latest updates.", note: "at the top / at the bottom of a page" },
        { sentence: "I heard the breaking news on the radio at 8 o'clock.", note: "on the radio; at + a clock time" },
        { sentence: "My brother gets all his news on social media.", note: "on + a website, an app or social media" },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "Why does Omar want to read the news in English?", options: ["His friend wants him to watch TV", "His manager says he should", "He has an exam tomorrow", "He wants to become a reporter"], correct: 1 },
      { question: "Which section will Omar read first?", options: ["Business", "Technology", "World", "Sport"], correct: 3 },
      { question: "According to Mariam, what happens after the first breaking news report?", options: ["The website adds updates later", "The website deletes the story", "The reporter stops writing", "The story moves to a magazine"], correct: 0 },
      { question: "What does Mariam tell Omar to do with a story he saw only on social media?", options: ["Share it quickly with friends", "Write an article about it", "Check if a trusted news website has it", "Never read any news online"], correct: 2 },
    ],
    grammarExercises: [
      { question: "I watched the match results ___ TV.", options: ["in", "on", "at", "by"], correct: 1 },
      { question: "There is an interesting article ___ today's newspaper.", options: ["on", "at", "in", "by"], correct: 2 },
      { question: "The latest updates are ___ the top of the page.", options: ["at", "in", "of", "by"], correct: 0 },
      { question: "You can find the football results ___ the sports section.", options: ["at", "to", "on", "in"], correct: 3 },
      { question: "Which sentence is correct?", options: ["I read it on the newspaper.", "I heard it in the radio.", "I saw it on TV.", "I saw it at social media."], correct: 2 },
      { question: "The story about the new school is ___ page 4.", options: ["on", "in", "at", "of"], correct: 0 },
    ],
    examQuestions: [
      { question: "A person who saw an event happen and can describe it is ___.", options: ["an editor", "an eyewitness", "a reader", "a section"], correct: 1 },
      { question: "'Breaking news' is ___.", options: ["an old story that nobody reads", "the sports results", "a funny story for children", "very new, important news reported as it happens"], correct: 3 },
      { question: "The person who decides what goes in the newspaper and checks the writing is the ___.", options: ["editor", "eyewitness", "reader", "source"], correct: 0 },
      { question: "You want to know the football results. Which section should you open?", options: ["Business", "Sport", "Technology", "Health"], correct: 1 },
      { question: "The website posted an ___ at 6 p.m. with more details about the fire.", options: ["update", "eyewitness", "editor", "front page"], correct: 0 },
      { question: "I usually listen to the news ___ the radio in the car.", options: ["in", "at", "on", "by"], correct: 2 },
      { question: "What should you do before you share a story you saw on social media?", options: ["Share it before your friends do", "Only read the first line", "Check if a trusted news website reports it too", "Add your own opinion to it"], correct: 2 },
      { question: "Where are the most important stories in a printed newspaper?", options: ["On the front page", "On the last page", "In the sports section", "Under the photos"], correct: 0 },
    ],
    homeworkQuestions: [
      { question: "A good reporter always says where the information comes from. This is the story's ___.", options: ["section", "source", "update", "front page"], correct: 1 },
      { question: "Choose the correct sentence.", options: ["The latest article is in the website.", "The latest article is at the website.", "The latest article is by the website.", "The latest article is on the website."], correct: 3 },
      { question: "The ___ went to the hospital to interview the doctors.", options: ["reporter", "front page", "section", "media"], correct: 0 },
      { question: "Look ___ the bottom of the page for older stories.", options: ["in", "on", "at", "to"], correct: 2 },
    ],
    reading: {
      title: "Your First Week with English News",
      text:
        "Many Egyptians want to improve their English, and reading the news is one of the best ways to do it. The news is about real life, it is new every day, and it uses the English that people really write and speak. But for a beginner, a news website can look busy and difficult. Here is a simple plan for your first week.\n\n" +
        "First, learn how a news website is organised. At the top of the page, there is usually a menu with sections such as World, Business, Sport, Health and Technology. The most important stories of the day are at the top of the home page, like the front page of a printed newspaper. Each story has a title, a photo and a short article under it.\n\n" +
        "Second, choose a section you already enjoy. If you love football, start in the sports section. If you work in a bank, try the business section. When you already know something about a topic, it is easier to guess new words. Read one or two short articles a day, and don't try to understand every word.\n\n" +
        "Third, notice the red 'Breaking News' sign. It means something important is happening right now. The first report is usually short because the reporters do not have all the facts yet. During the day, the website adds updates with new information, for example from eyewitnesses or official sources.\n\n" +
        "Finally, always ask, 'Where does this information come from?' A good article tells you its sources. Be careful with stories you see only on social media, and check a trusted news website before you share them. After one week, you will know the key words, and the news will feel much easier.",
      questions: [
        { question: "According to the article, why is reading the news a good way to learn English?", options: ["It is always short and easy", "It is about real life and uses real English", "It has no difficult words", "It is only about sport"], correct: 1 },
        { question: "Where can you usually find the menu of sections?", options: ["At the bottom of the page", "Under each photo", "At the top of the page", "Inside the breaking news sign"], correct: 2 },
        { question: "The most important stories on the home page are like ___.", options: ["the sports section", "an eyewitness report", "the last page of a magazine", "the front page of a printed newspaper"], correct: 3 },
        { question: "Why should you start with a section you already enjoy?", options: ["It is easier to guess new words", "It has fewer articles", "Its articles are always shorter", "It never has breaking news"], correct: 0 },
        { question: "How many articles does the writer suggest reading each day?", options: ["Five or six", "One or two", "Every article in one section", "Only the titles"], correct: 1 },
        { question: "Why is the first breaking news report usually short?", options: ["The reporters do not have all the facts yet", "Readers do not like long articles", "The editor is on holiday", "It is written only for social media"], correct: 0 },
        { question: "In paragraph 4, 'updates' are ___.", options: ["old stories from last week", "advertisements on the page", "new information added to a story", "photos of the reporters"], correct: 2 },
        { question: "What does the writer say about stories you see only on social media?", options: ["They are always true", "They are always false", "You should share them quickly", "You should check them on a trusted news website first"], correct: 3 },
        { question: "Who is this article mainly written for?", options: ["Professional reporters", "Learners who are new to reading news in English", "Newspaper editors", "Football players"], correct: 1 },
      ],
    },
    listening: {
      transcript:
        "Good morning, and welcome to the eight o'clock news on City Radio. I'm Salma Adel. First, some breaking news: heavy rain has closed part of the Corniche road in Alexandria this morning. Our reporter Karim is there now, and an eyewitness told him that the traffic is moving very slowly. We will bring you an update at nine o'clock. In other news, a new public library opens today in Smouha, with a special reading room for children. And in sport, the city's basketball team won last night's match by six points. For more stories, visit our website, where you can find all our news in the local, sport and weather sections. That's all for now. Stay with us for music after the break.",
      questions: [
        { question: "What time is this news programme?", options: ["Six o'clock", "Seven o'clock", "Nine o'clock", "Eight o'clock"], correct: 3 },
        { question: "What is the breaking news?", options: ["A new library has opened", "Heavy rain has closed part of the Corniche road", "The basketball team won a match", "The radio station has a new website"], correct: 1 },
        { question: "Who told the reporter that the traffic is moving slowly?", options: ["An eyewitness", "The editor", "Salma Adel", "A basketball player"], correct: 0 },
        { question: "When will the radio station give an update?", options: ["At nine o'clock", "After the music", "Tomorrow morning", "At ten o'clock"], correct: 0 },
        { question: "Where can listeners find more stories?", options: ["In a printed newspaper", "On TV", "On the radio station's website", "At the new library"], correct: 2 },
      ],
    },
    discussionQuestions: [
      { question: "Where do you usually get your news: on TV, on the radio, in newspapers or online?", modelAnswer: "I usually get my news on my phone, from news websites and apps. My parents still watch the news on TV every evening, so sometimes I watch it with them.", emoji: "📱" },
      { question: "Which section of a news website would you read first, and why?", modelAnswer: "I would read the technology section first because I work with computers. I already know many words about this topic, so the articles are easier for me to understand.", emoji: "🗂️" },
      { question: "Why is it important to check the source of a story before you share it?", modelAnswer: "Some stories on social media are not true, and sharing them can confuse or even hurt people. When a trusted news website reports the same story with clear sources, I feel more confident that it is correct.", emoji: "🔎" },
    ],
    writingPrompt:
      "Write a short paragraph (60–80 words) about how you get the news. Say where you read, watch or listen to it, which sections you like, and how you check that a story is true. Use at least three phrases from the lesson, such as on TV, in the newspaper or at the top of the page.",
    speakingPrompt:
      "Open an English news website or app and choose one short article. Then talk to a partner for one minute: say which section it is in, what the story is about, who the reporter or source is, and whether there were any updates.",
  },
};

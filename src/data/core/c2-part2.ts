import type { LessonData } from "../lessons";

export const c2Part2: Record<string, LessonData> = {
  "c2-11": {
    levelId: "c2",
    levelLabel: "C2 Proficiency",
    lessonNumber: 11,
    title: "In a nutshell",
    description: "Paraphrase and summarise complex texts accurately, changing wording and structure while preserving the original meaning, emphasis and degree of certainty.",
    vocabulary: [
      { word: "gist", meaning: "the main or general meaning of something", example: "I didn't catch every word, but I understood the gist of the lecture.", emoji: "💡", arabic: "الفكرة العامة / جوهر الكلام" },
      { word: "in a nutshell", meaning: "in very few words; briefly", example: "In a nutshell, the project failed because nobody was responsible for the budget.", emoji: "🥜", arabic: "باختصار شديد" },
      { word: "condense", meaning: "to make a text shorter while keeping the important parts", example: "She condensed a forty-page report into a two-page briefing for the board.", emoji: "🗜️", arabic: "يختصر / يكثّف" },
      { word: "paraphrase", meaning: "to express someone's meaning in different words", example: "If you paraphrase a source, you must still acknowledge the author.", emoji: "🔄", arabic: "يعيد صياغة" },
      { word: "distil", meaning: "to extract the most essential ideas from a large amount of material", example: "The committee distilled hundreds of complaints into five clear recommendations.", emoji: "⚗️", arabic: "يستخلص" },
      { word: "verbatim", meaning: "using exactly the same words", example: "The official statement was reproduced verbatim in every newspaper.", emoji: "📋", arabic: "حرفيًا / بالحرف الواحد" },
      { word: "crux", meaning: "the most important or difficult point of an issue", example: "The crux of the matter is whether the city can afford the repairs.", emoji: "🎯", arabic: "لبّ المسألة" },
      { word: "succinct", meaning: "expressed clearly in few words", example: "His succinct reply left no room for misunderstanding.", emoji: "✂️", arabic: "موجز ومحكم" },
      { word: "encapsulate", meaning: "to express the essential features of something briefly", example: "The title encapsulates the novel's central conflict in three words.", emoji: "💊", arabic: "يُجمل / يلخّص في إيجاز" },
      { word: "salient", meaning: "most noticeable or important", example: "The summary should highlight only the salient findings of the study.", emoji: "📌", arabic: "بارز / جوهري" },
      { word: "boil down to", meaning: "to be, essentially, a matter of", example: "The whole disagreement boils down to a question of trust.", emoji: "🍲", arabic: "يتلخّص في" },
      { word: "recapitulate", meaning: "to repeat the main points of something", example: "Before taking questions, the speaker briefly recapitulated her three main arguments.", emoji: "🔁", arabic: "يُعيد تلخيص النقاط الرئيسية" },
    ],
    dialogue: [
      { speaker: "Nour", text: "Karim, the newsletter goes to print on Thursday, and this coastal erosion report is ninety pages long. Can you condense it into three hundred words?" },
      { speaker: "Karim", text: "Three hundred? That's brutal. Half of it is methodology, though, so I suppose the crux is in the last two chapters." },
      { speaker: "Nour", text: "Exactly. Readers want the gist, not the sampling procedure. What does it boil down to?" },
      { speaker: "Karim", text: "In a nutshell: the shoreline near Montaza is retreating faster than predicted, and the breakwaters built in the nineties are partly to blame." },
      { speaker: "Nour", text: "That's succinct. But be careful: did the authors actually say \"to blame\"?" },
      { speaker: "Karim", text: "Not verbatim. They wrote that the structures \"may have contributed to altered sediment flow\"." },
      { speaker: "Nour", text: "Then your paraphrase has turned a cautious suggestion into an accusation. Keep the hedge." },
      { speaker: "Karim", text: "Fair point. \"The breakwaters may have disrupted the natural movement of sand.\" Better?" },
      { speaker: "Nour", text: "Much better. You've changed the wording and the structure without changing the claim. That's the whole art." },
      { speaker: "Karim", text: "Should I recapitulate the recommendations too, or just mention that there are some?" },
      { speaker: "Nour", text: "List the two salient ones: the monitoring programme and the beach replenishment trial. Readers can find the rest online." },
      { speaker: "Karim", text: "Got it. I'll distil it tonight and send you a draft before ten tomorrow." },
    ],
    grammar: {
      title: "Paraphrasing and summarising: changing form while keeping meaning",
      explanation: "A good paraphrase changes both the words and the structure of the original while keeping its meaning, emphasis and degree of certainty. Useful techniques include changing word class (\"the economy grew rapidly\" → \"rapid economic growth\"), switching between active and passive, reordering clauses and replacing phrases with precise synonyms. A summary goes further: it removes examples, repetition and detail, and condenses the remaining ideas into fewer, denser sentences, often introduced by frames such as \"In essence,\" or \"The central claim is that…\". The most common mistakes are patchwriting (keeping the original sentence pattern and merely swapping synonyms) and distortion, especially dropping hedges such as \"may\" or \"tends to\", which turns a cautious claim into a confident one.",
      examples: [
        { sentence: "Original: \"Prices rose sharply because demand increased.\" Paraphrase: \"A surge in demand led to a steep rise in prices.\"", note: "Verbs become nouns (nominalisation) and the cause now comes first." },
        { sentence: "Original: \"Researchers interviewed 300 fishermen.\" Paraphrase: \"Three hundred fishermen were interviewed for the study.\"", note: "Active to passive shifts the focus to the participants." },
        { sentence: "Original: \"Although the plan was costly, the council approved it.\" Paraphrase: \"The council approved the plan despite its high cost.\"", note: "A full clause is reduced to a prepositional phrase." },
        { sentence: "Original: \"The data suggest that sleep may improve memory.\" Paraphrase: \"According to the data, sleep appears to benefit memory.\"", note: "The hedge is kept (\"appears to\"), so the level of certainty is unchanged." },
        { sentence: "In essence, the report argues that tourism has outgrown the city's infrastructure.", note: "A summary frame introducing the central claim in one sentence." },
        { sentence: "Wrong: \"The data prove that sleep improves memory.\"", note: "Distortion: the hedge \"may\" has been lost, so the claim is stronger than the original." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What does Nour ask Karim to do with the report?", options: ["Translate it into Arabic", "Reduce it to about three hundred words", "Check its methodology", "Print it by Thursday"], correct: 1 },
      { question: "Why does Nour object to Karim's phrase \"to blame\"?", options: ["It is too informal for a newsletter", "It repeats the authors' words verbatim", "It makes the authors' claim sound more certain than it was", "It is longer than the original"], correct: 2 },
      { question: "Which recommendations does Nour want included?", options: ["All of them, in full", "None; readers can find them online", "Only a new breakwater design", "The monitoring programme and the beach replenishment trial"], correct: 3 },
      { question: "According to Nour, what is \"the whole art\" of paraphrasing?", options: ["Changing wording and structure while keeping the claim", "Using as many synonyms as possible", "Copying the key sentences exactly", "Making the original sound more confident"], correct: 0 },
    ],
    grammarExercises: [
      { question: "Which paraphrase changes BOTH the vocabulary and the structure of \"The company lost money because it expanded too quickly\"?", options: ["The company lost money because it grew too fast.", "The company lost cash because it expanded too rapidly.", "Over-rapid expansion led to the company's financial losses.", "The company lost money since it expanded too quickly."], correct: 2 },
      { question: "Original: \"Online courses may help some adults return to education.\" Which paraphrase keeps the original level of certainty?", options: ["Online courses help adults return to education.", "Online courses will bring adults back to education.", "Online learning can encourage certain adults to resume their studies.", "Online learning always brings adults back to study."], correct: 2 },
      { question: "\"Although the bridge was old, engineers declared it safe.\" → \"Engineers declared the bridge safe ___ its age.\"", options: ["although", "despite", "because of", "in spite"], correct: 1 },
      { question: "Which phrase best introduces the central claim in a summary?", options: ["By the way,", "Needless to say,", "Out of the blue,", "In essence,"], correct: 3 },
      { question: "\"The government reduced taxes significantly.\" Choose the nominalised version.", options: ["A significant tax reduction was introduced by the government.", "The government significantly reduced taxes.", "Taxes, the government reduced significantly.", "The government was reducing taxes significantly."], correct: 0 },
      { question: "What should a summary normally leave out?", options: ["The writer's main argument", "Examples and repeated details", "The key conclusion", "The degree of certainty of the claims"], correct: 1 },
    ],
    examQuestions: [
      { question: "I didn't follow every detail, but I got the ___ of what she said.", options: ["verbatim", "gist", "salient", "succinct"], correct: 1 },
      { question: "Please quote the witness ___; do not change a single word.", options: ["succinctly", "salient", "verbatim", "in a nutshell"], correct: 2 },
      { question: "The whole argument ___ a question of money.", options: ["boils down to", "distils", "encapsulates in", "recapitulates"], correct: 0 },
      { question: "Which word means \"most noticeable or important\"?", options: ["succinct", "verbatim", "condensed", "salient"], correct: 3 },
      { question: "Which sentence keeps the hedge of \"Coffee might reduce the risk of some diseases\"?", options: ["Coffee reduces disease.", "Coffee may lower the risk of certain illnesses.", "Coffee prevents illness.", "Coffee definitely lowers some risks."], correct: 1 },
      { question: "The report was ___ from 80 pages into a two-page briefing.", options: ["condensed", "paraphrased", "salient", "recapitulated"], correct: 0 },
      { question: "Keeping the original sentence pattern and only swapping synonyms is called ___.", options: ["summarising", "nominalisation", "patchwriting", "distilling"], correct: 2 },
      { question: "Before closing, the lecturer ___ the three main points of the session.", options: ["boiled down", "encapsulated in", "verbatim", "recapitulated"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "His reply was ___: just two sentences, but perfectly clear.", options: ["verbatim", "succinct", "salient", "condensed"], correct: 1 },
      { question: "Choose the best paraphrase of \"Many students find grammar boring.\"", options: ["Many students find grammar dull.", "Many pupils find grammar boring.", "Students find all grammar boring.", "Grammar is regarded as tedious by a large number of students."], correct: 3 },
      { question: "The ___ of the problem is that nobody wants to pay for maintenance.", options: ["crux", "verbatim", "nutshell", "paraphrase"], correct: 0 },
      { question: "The book's title neatly ___ its main message.", options: ["boils down", "recapitulates to", "encapsulates", "distils from"], correct: 2 },
    ],
    reading: {
      title: "The Woman Who Shortens Books",
      text: `For eleven years, Salma Fawzy has earned her living by making long things short. At a small publishing house in Cairo's Garden City district, she writes the back-cover summaries of novels, the executive summaries of academic reports and, on difficult weeks, the one-line descriptions that appear in the catalogue. Her colleagues joke that she could condense the Nile into a teaspoon. Over the years she has summarised everything from four-hundred-page histories of the Mediterranean to slim volumes of poetry. She takes the joke as a compliment, though not entirely.

"People assume summarising is a lesser skill than writing," she says, stirring her tea in the café opposite the office. "In fact, it is mostly reading. You cannot shorten a book you have not understood, and you cannot understand it by skimming." Her method is slow. She reads a manuscript twice, the second time with a pencil, marking not the beautiful sentences but the load-bearing ones: the claims without which the argument would collapse. Only then does she close the book and write from memory.

That last step is the crux of her approach. Writing with the original open, she explains, invites patchwriting: the temptation to follow the author's sentence pattern and simply exchange words for synonyms. The result looks like a paraphrase but behaves like a copy. "If I can't explain the idea without looking, I haven't distilled it yet. I've only rearranged it."

Her most instructive failure came early in her career. Asked to summarise a medical study for a general readership, she wrote that a common spice "protects against memory loss". The authors had written that it "may be associated with slower cognitive decline in some older adults". Within a week, a pharmacy chain had quoted her sentence on its posters, and the researchers wrote an understandably irritated letter. "I had kept the gist and lost the truth," she says. "Every hedge I deleted was a fact about how much the scientists actually knew." Since then, she has treated words such as may, tends to and in some cases as part of the content, not decoration.

The opposite danger, she believes, is cowardice: a summary so loaded with qualifications that it says nothing. Her test is whether a reader who knows only the summary could explain the book's central claim to a friend, accurately and in a sentence or two. If the answer is yes, the summary has done its job; if the reader would have to guess, it has failed, however elegant its phrasing.

Her colleagues have noticed that the method has changed how she reads everything else, too. She admits that she now finds it difficult to enjoy a newspaper column without mentally condensing it, and that she has grown impatient with speakers who take ten minutes to make a point that could be encapsulated in a sentence. At home, her teenage son has learned to begin every request with its conclusion: "In a nutshell, Mum, I need two hundred pounds for a school trip." She considers this the most practical result of her career.

Asked whether artificial intelligence threatens her profession, she smiles. Machines, she concedes, are already fast and fluent at shortening text. What they cannot yet do reliably is judge which detail matters to this reader, in this context, today. "A summary is not a smaller copy of a book," she says. "It is an argument about what the book is for." Then, characteristically, she recapitulates her whole philosophy in four words: "Understand first. Cut second."`,
      questions: [
        { question: "What is Salma's job?", options: ["She translates novels into Arabic", "She writes summaries and short descriptions for a publisher", "She designs book covers", "She teaches creative writing"], correct: 1 },
        { question: "How does Salma react to the joke about condensing the Nile?", options: ["She is offended by it", "She does not understand it", "She takes it partly as a compliment", "She tells it to every new colleague"], correct: 2 },
        { question: "What does Salma mark during her second reading?", options: ["The most beautiful sentences", "Words she does not know", "Grammar mistakes", "The essential claims of the argument"], correct: 3 },
        { question: "Why does she write her summaries without the original open?", options: ["To avoid copying the author's structure", "Because she has an excellent memory", "To save time", "Because the manuscripts are confidential"], correct: 0 },
        { question: "In paragraph 2, \"load-bearing\" sentences are sentences that ___.", options: ["are the longest", "support the whole argument", "are hardest to translate", "contain statistics"], correct: 1 },
        { question: "What went wrong with the medical summary?", options: ["She misspelled the spice's name", "She made a cautious finding sound certain", "She forgot to mention the authors", "She submitted it too late"], correct: 1 },
        { question: "What does Salma now think about words such as \"may\" and \"tends to\"?", options: ["They are decoration that can be removed", "They should be replaced with stronger verbs", "They carry real information about certainty", "They make writing sound weak"], correct: 2 },
        { question: "What is the \"opposite danger\" Salma describes?", options: ["Summaries that are too short", "Summaries that are too elegant", "Summaries written by machines", "Summaries so qualified that they say nothing"], correct: 3 },
        { question: "What can we infer about her view of artificial intelligence?", options: ["She believes it will soon replace her completely", "She refuses to use it", "She thinks it is useless at shortening text", "She sees judgement about relevance as still a human strength"], correct: 3 },
        { question: "What is the overall tone of the article?", options: ["Admiring and reflective", "Angry and critical", "Humorous and mocking", "Neutral and statistical"], correct: 0 },
      ],
    },
    listening: {
      transcript: "Hello everyone, this is Dr Hassan with a quick note before Monday's seminar. For your assignment, you'll summarise the article on water management in the Delta in no more than one hundred and fifty words. Three reminders. First, please don't quote the article verbatim; I want to see your own sentences. Second, keep the authors' level of certainty: if they say a policy 'may' work, don't tell me it 'will'. Third, leave out the case studies; just state the central argument and the two main recommendations. Submit your work through the portal by Sunday at nine p.m. See you on Monday.",
      questions: [
        { question: "What is the maximum length of the summary?", options: ["One hundred words", "One hundred and fifty words", "Two hundred words", "Three hundred words"], correct: 1 },
        { question: "What is the article about?", options: ["Tourism in Alexandria", "Climate change in Sinai", "Water management in the Delta", "Farming in Upper Egypt"], correct: 2 },
        { question: "Why does Dr Hassan mention the words \"may\" and \"will\"?", options: ["To show a difference between British and American English", "To warn students not to change the authors' certainty", "To explain a grammar test", "To give an example of a good quotation"], correct: 1 },
        { question: "What should students leave out?", options: ["The central argument", "The two main recommendations", "The authors' names", "The case studies"], correct: 3 },
        { question: "When is the deadline?", options: ["Sunday at nine p.m.", "Monday morning", "Saturday at noon", "Thursday at nine p.m."], correct: 0 },
      ],
    },
    discussionQuestions: [
      { question: "Is it harder to write a long text or a good summary of one?", modelAnswer: "I find summarising harder, because it forces me to decide what really matters. Writing at length lets me hide uncertainty behind detail, whereas a summary shows immediately whether I have understood the core argument.", emoji: "📝" },
      { question: "When might a summary be misleading even if every sentence in it is accurate?", modelAnswer: "A summary can mislead through selection: if it reports only the dramatic findings and omits the limitations, the reader forms a false impression. Accuracy at the level of sentences does not guarantee fairness at the level of the whole.", emoji: "🤔" },
      { question: "Should students be allowed to use AI tools to summarise their reading?", modelAnswer: "They can be useful for a first overview, but students should always check the summary against the original. Otherwise they risk adopting a machine's judgement about what is important instead of developing their own.", emoji: "🤖" },
    ],
    writingPrompt: "Choose a long article (at least 1,500 words) on an issue affecting Egypt, such as water, urban growth or education. Write a 200-word summary for an educated general reader that states the central claim, the main supporting evidence and the authors' conclusion, without quoting verbatim and without altering the authors' degree of certainty.",
    speakingPrompt: "Give a two-minute spoken summary of a book, film or documentary you know well. Begin with a one-sentence 'nutshell' version, then expand on the two or three salient points, and finish by recapitulating the central message in different words.",
  },

  "c2-12": {
    levelId: "c2",
    levelLabel: "C2 Proficiency",
    lessonNumber: 12,
    title: "A formal proposal",
    description: "Write well-organised formal proposals and reports, presenting aims, findings and recommendations in an objective, impersonal and persuasive style.",
    vocabulary: [
      { word: "feasibility", meaning: "how possible or practical something is to do", example: "The board ordered a feasibility study before approving the new ferry route.", emoji: "🔍", arabic: "الجدوى / إمكانية التنفيذ" },
      { word: "allocate", meaning: "to officially give money, time or resources for a purpose", example: "The faculty has agreed to allocate two rooms to the new tutoring centre.", emoji: "💰", arabic: "يخصّص" },
      { word: "stakeholder", meaning: "a person or group affected by or interested in a project", example: "All stakeholders, including parents and teachers, were consulted before the decision.", emoji: "🤝", arabic: "صاحب مصلحة / طرف معنيّ" },
      { word: "implement", meaning: "to put a plan or decision into action", example: "The new timetable will be implemented at the start of the next term.", emoji: "⚙️", arabic: "ينفّذ / يطبّق" },
      { word: "outline", meaning: "to describe the main facts or points of something", example: "The first section outlines the problem and the aims of the project.", emoji: "📝", arabic: "يوضّح الخطوط العريضة" },
      { word: "objective", meaning: "a specific aim that you plan to achieve", example: "The main objective of the scheme is to reduce plastic waste on local beaches.", emoji: "🎯", arabic: "هدف" },
      { word: "rationale", meaning: "the reasons that explain a decision or plan", example: "The proposal clearly explains the rationale for choosing solar energy.", emoji: "🧠", arabic: "المبرّر / الأساس المنطقي" },
      { word: "projected", meaning: "estimated for the future, based on present information", example: "The projected cost of the first phase is 120,000 Egyptian pounds.", emoji: "📈", arabic: "متوقَّع / مُقدَّر" },
      { word: "viable", meaning: "able to work successfully; realistic", example: "Without regular funding, the clinic is not a viable long-term project.", emoji: "✅", arabic: "قابل للتطبيق / مُجدٍ" },
      { word: "phased", meaning: "introduced gradually, in separate stages", example: "A phased launch allows the team to fix problems before expanding.", emoji: "🪜", arabic: "مرحلي / على مراحل" },
      { word: "endorse", meaning: "to publicly or officially support something", example: "The student union has formally endorsed the proposal.", emoji: "👍", arabic: "يؤيّد / يُقِرّ" },
      { word: "cost-effective", meaning: "giving good results for the money spent", example: "Training local volunteers proved more cost-effective than hiring outside experts.", emoji: "💡", arabic: "فعّال من حيث التكلفة" },
    ],
    dialogue: [
      { speaker: "Youssef", text: "Mariam, the dean wants our proposal for the peer-tutoring centre by Sunday. I've drafted the introduction, but it sounds like a WhatsApp message." },
      { speaker: "Mariam", text: "Read me the first line." },
      { speaker: "Youssef", text: "\"We really think the faculty needs a tutoring centre because students are struggling.\"" },
      { speaker: "Mariam", text: "Right. Try something more impersonal: \"The aim of this proposal is to outline the rationale for establishing a peer-tutoring centre.\"" },
      { speaker: "Youssef", text: "Better. Then I'll present the survey. Should I write \"we found that lots of students fail\"?" },
      { speaker: "Mariam", text: "I'd say \"It was found that 38 per cent of first-year students failed at least one core module.\" Precise figures, passive voice, no drama." },
      { speaker: "Youssef", text: "And for the recommendations: \"We suggest to open it in October\"?" },
      { speaker: "Mariam", text: "Careful, \"suggest to\" isn't possible. Either \"We suggest opening it in October\" or \"It is recommended that the centre open in October.\"" },
      { speaker: "Youssef", text: "Got it. What about the cost? The dean will ask whether it's viable." },
      { speaker: "Mariam", text: "Include a feasibility section. Show that a phased launch, two rooms first and then four, is cost-effective, and that the projected cost is under 120,000 pounds for the first year." },
      { speaker: "Youssef", text: "Should we mention that the student union has endorsed the idea?" },
      { speaker: "Mariam", text: "Definitely. Stakeholder support is often what persuades a committee to allocate funds." },
    ],
    grammar: {
      title: "The language of formal proposals and reports",
      explanation: "Proposals and reports use an impersonal, objective style organised under clear headings (Introduction, Findings, Recommendations, Conclusion). The purpose is stated directly: \"The aim of this proposal is to…\". Findings are often reported with passive or impersonal structures, such as \"It was found that…\" or \"The majority of respondents indicated…\", and supported by precise figures rather than emotive adjectives. Recommendations use recommend or suggest + -ing, or + that-clause, often with should or the subjunctive: \"It is recommended that the council (should) review the budget.\" A frequent error is \"suggest to do\" or \"recommend you to do\"; neither is correct. Avoid contractions, rhetorical questions and personal phrases such as \"I really think\".",
      examples: [
        { sentence: "The purpose of this report is to evaluate the pilot recycling scheme in Smouha.", note: "States the aim directly in the opening line." },
        { sentence: "It was found that fewer than half of residents separated their waste regularly.", note: "An impersonal passive presents a finding objectively." },
        { sentence: "The majority of respondents (64%) expressed dissatisfaction with collection times.", note: "Precise figures replace vague words such as \"lots\"." },
        { sentence: "It is recommended that the scheme be extended to two further districts.", note: "Recommendation with the subjunctive \"be\"." },
        { sentence: "We suggest introducing the service in phases, beginning in January.", note: "suggest + -ing; never \"suggest to introduce\"." },
        { sentence: "Should funding be approved, the centre could open in October.", note: "An inverted conditional adds formality." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "Why is Youssef unhappy with his introduction?", options: ["It is too long", "It sounds too informal", "It contains wrong figures", "It does not mention the dean"], correct: 1 },
      { question: "Which finding does Mariam suggest including?", options: ["Most students enjoy their courses", "The library is too small", "38 per cent of first-year students failed at least one core module", "Half the lecturers support the plan"], correct: 2 },
      { question: "What does Mariam say about \"We suggest to open it in October\"?", options: ["It is grammatically incorrect", "It is too formal", "It belongs in the conclusion", "It is perfect"], correct: 0 },
      { question: "Why does Mariam want to mention the student union's support?", options: ["To make the proposal longer", "Because the union will pay for the centre", "Because the dean is a member of the union", "Because stakeholder support helps persuade committees to fund projects"], correct: 3 },
    ],
    grammarExercises: [
      { question: "It is recommended that the library ___ open until 10 p.m.", options: ["stays", "stay", "to stay", "staying"], correct: 1 },
      { question: "Which sentence is correct?", options: ["We suggest to hire two more tutors.", "We recommend you to hire two more tutors.", "We suggest hiring two more tutors.", "We recommend to hire two more tutors."], correct: 2 },
      { question: "Which is the most appropriate opening for a formal proposal?", options: ["The aim of this proposal is to outline a plan for a community garden.", "Hi! We've got a great idea for you.", "So, basically, we want a garden.", "Wouldn't a garden be amazing?"], correct: 0 },
      { question: "Choose the most objective way to report a finding.", options: ["Loads of people hated the new timetable.", "Sadly, everyone was disappointed.", "I think the timetable is terrible.", "Seventy per cent of respondents rated the new timetable as unsatisfactory."], correct: 3 },
      { question: "___ funding be approved, work will begin in March.", options: ["If", "Should", "Would", "Unless"], correct: 1 },
      { question: "It ___ that most participants preferred the morning sessions.", options: ["was found", "found", "has finding", "was finding"], correct: 0 },
    ],
    examQuestions: [
      { question: "Before committing any money, the board ordered a ___ study to see if the project was realistic.", options: ["feasibility", "rationale", "stakeholder", "phased"], correct: 0 },
      { question: "The ministry has agreed to ___ 2 million pounds to the restoration project.", options: ["endorse", "allocate", "outline", "project"], correct: 1 },
      { question: "Parents, teachers and local businesses are all ___ in the new school.", options: ["objectives", "rationales", "stakeholders", "feasibilities"], correct: 2 },
      { question: "A ___ approach means the plan is introduced step by step.", options: ["viable", "projected", "cost-effective", "phased"], correct: 3 },
      { question: "The committee recommended that the proposal ___ rewritten.", options: ["is", "be", "being", "to be"], correct: 1 },
      { question: "Which word describes a plan that can actually work?", options: ["viable", "verbatim", "projected", "endorsed"], correct: 0 },
      { question: "We suggest ___ the survey to all departments.", options: ["to send", "sending", "send to", "sent"], correct: 1 },
      { question: "The ___ for the change is explained in section two.", options: ["stakeholder", "allocation", "rationale", "phase"], correct: 2 },
    ],
    homeworkQuestions: [
      { question: "Solar panels proved more ___ than diesel generators over ten years.", options: ["cost-effective", "phased", "stakeholder", "rationale"], correct: 0 },
      { question: "Under which heading would you normally find \"It is recommended that…\"?", options: ["Introduction", "Methodology", "Background", "Recommendations"], correct: 3 },
      { question: "The ___ cost of the project is 450,000 pounds, though the final figure may vary.", options: ["endorsed", "projected", "viable", "phased"], correct: 1 },
      { question: "The plan was formally ___ by the faculty council last week.", options: ["allocated", "outlined to", "endorsed", "implemented of"], correct: 2 },
    ],
    reading: {
      title: "Inspiring, Not Fundable",
      text: `When Farida Mansour first submitted her proposal for rooftop vegetable gardens on public schools in Alexandria, it was returned within a week with a single handwritten comment in the margin: "Inspiring. Not fundable." She remembers reading those three words on the tram home and feeling, in her own phrase, "politely destroyed". The proposal had taken her three months to write.

The idea itself was sound. Many school roofs in the city are flat, sunny and unused, and a small pilot at her former secondary school in Sidi Gaber had produced herbs, tomatoes and a surprising amount of student enthusiasm. The problem, as a retired civil servant later explained to her, was the document. It opened with a paragraph about childhood memories of her grandmother's balcony, used the word "amazing" four times, and did not mention money until page six.

Her second attempt began with a different question: what does the person reading this need in order to say yes? The answer, she discovered, was not passion but reassurance. The revised proposal opened with a single sentence stating its aim. It then summarised the problem in figures: the number of eligible roofs, the cost of fresh produce for school canteens, and the results of a survey in which 72 per cent of parents supported the scheme. Personal anecdote disappeared entirely, replaced by a short account of the pilot, written in the passive voice and supported by photographs and a teacher's evaluation.

The most important change, however, was the feasibility section. Instead of asking for funds to equip forty schools at once, Farida proposed a phased roll-out: five schools in the first year, with clear criteria for deciding whether to expand. She itemised every cost, from waterproof membranes to seeds, and identified which stakeholders (the parents' association, a local plant nursery and the school maintenance department) had already agreed to contribute labour or materials. Each recommendation began with the same formula: "It is recommended that…". "It felt bureaucratic," she admits, "but every sentence answered an objection before anyone raised it."

The revised proposal was approved with a modest grant, enough for three schools rather than five. Two years later, the programme has expanded to eleven, and Farida is frequently asked to advise other young applicants. Her advice is consistently unromantic. Write the recommendations first, she tells them, and make sure everything else in the document justifies them. Remove any sentence that a sceptical reader could dismiss as mere opinion. And never confuse the reader's enthusiasm with their approval: committees may admire an idea, but they fund a plan.

Not everyone agrees with her. Some colleagues argue that her approach drains proposals of the very passion that makes community projects succeed, and that funders are people, not machines. Farida accepts part of the criticism. Passion, she concedes, still matters; it simply belongs in the right place. A short quotation from a pupil, placed in an appendix, can remind a committee that real children are involved. What it cannot do is replace a budget. "Emotion opens the door," she says, "but evidence is what walks through it."

She still keeps the original rejected draft in a drawer. Occasionally she rereads the paragraph about her grandmother's balcony, which she continues to think is the best thing she has ever written. It simply belonged, she now believes, in a different kind of document.`,
      questions: [
        { question: "What did the comment \"Inspiring. Not fundable.\" suggest?", options: ["The idea was good, but the proposal did not justify funding", "The idea was dangerous", "The committee had no money that year", "The proposal was too short"], correct: 0 },
        { question: "Where had the pilot project taken place?", options: ["At a university in Cairo", "On her grandmother's balcony", "At her former secondary school in Sidi Gaber", "At a plant nursery in Smouha"], correct: 2 },
        { question: "What was one weakness of the first proposal?", options: ["It contained too many statistics", "It did not mention money until page six", "It was written in the passive voice", "It requested funding for only three schools"], correct: 1 },
        { question: "According to Farida, what does the reader of a proposal mainly need?", options: ["Passion", "Entertainment", "Personal stories", "Reassurance"], correct: 3 },
        { question: "How did the revised proposal present the problem?", options: ["Through childhood memories", "Through figures and survey results", "Through a list of complaints", "Through a poem"], correct: 1 },
        { question: "What does \"phased roll-out\" mean in paragraph 4?", options: ["Introducing the scheme gradually, in stages", "Cancelling the scheme in stages", "Launching in all schools at once", "Testing the scheme only in private schools"], correct: 0 },
        { question: "Why did Farida say every sentence \"answered an objection before anyone raised it\"?", options: ["Because the committee had already complained", "Because she anticipated doubts and addressed them in advance", "Because she wrote the objections herself", "Because the recommendations were very short"], correct: 1 },
        { question: "What happened to the revised proposal?", options: ["It was rejected again", "It received full funding for forty schools", "It was approved with less money than requested", "It was sent to another ministry"], correct: 2 },
        { question: "What does Farida mean by \"committees may admire an idea, but they fund a plan\"?", options: ["Committees prefer ideas to plans", "Committees never admire ideas", "Plans are less important than ideas", "Enthusiasm alone does not secure funding; a practical plan does"], correct: 3 },
        { question: "What is implied by the final paragraph?", options: ["Farida regrets changing the proposal", "She values personal writing but recognises it suits other genres", "She plans to rewrite the proposal again", "The paragraph about her grandmother was badly written"], correct: 1 },
      ],
    },
    listening: {
      transcript: "Good afternoon, Ms Mansour. This is Laila Ibrahim from the Coastal Communities Foundation, calling about your proposal for the school garden extension. The panel met yesterday and was broadly positive, but before we can approve funding we need two things. First, a revised budget that separates one-off equipment costs from annual running costs. Second, a short letter from the education directorate confirming that the schools may use their roofs. If we receive both by the twentieth of this month, your application will go to the final committee in March. Please call me back on extension 214 if anything is unclear.",
      questions: [
        { question: "Who is calling?", options: ["A school headteacher", "A programme officer from a foundation", "A journalist", "A parent"], correct: 1 },
        { question: "What was the panel's reaction?", options: ["It rejected the proposal", "It had not read the proposal", "It was broadly positive", "It asked for a completely new idea"], correct: 2 },
        { question: "What must the revised budget do?", options: ["Separate one-off costs from annual running costs", "Reduce the total by half", "Include staff salaries", "Be written in Arabic"], correct: 0 },
        { question: "What should the letter from the education directorate confirm?", options: ["That teachers will be paid extra", "That the panel's decision is final", "That students' parents agree", "That the schools may use their roofs"], correct: 3 },
        { question: "What happens if both documents arrive by the twentieth?", options: ["The money will be sent immediately", "The application will go to the final committee in March", "The proposal will be rejected", "Laila will visit the schools"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "Why do personal anecdotes often weaken a formal proposal?", modelAnswer: "Anecdotes can make the writer seem subjective, and a committee needs evidence it can verify. A single story may be moving, but figures and clear criteria show that the project will work beyond one example.", emoji: "📄" },
      { question: "What makes a recommendation convincing to a sceptical reader?", modelAnswer: "A convincing recommendation is specific, costed and linked directly to the findings. If the reader can see exactly how each recommendation follows from the evidence, there is little room for doubt.", emoji: "🧐" },
      { question: "Is a phased approach always better than launching a project all at once?", modelAnswer: "Not always, because some projects lose momentum if they are introduced too slowly. However, a phased approach reduces risk and allows organisers to learn from early mistakes, which usually reassures funders.", emoji: "🪜" },
    ],
    writingPrompt: "Write a formal proposal of 300–350 words to the board of a youth centre in Alexandria recommending a new service, such as a coding club or a study room. Use headings, state the aim, present findings from an imagined survey, include a feasibility section and give at least two recommendations using impersonal structures.",
    speakingPrompt: "Present a three-minute pitch to a funding committee for a community project in your neighbourhood. State the aim, summarise the evidence of need, explain the projected costs and a phased plan, and end with one clear recommendation.",
  },

  "c2-13": {
    levelId: "c2",
    levelLabel: "C2 Proficiency",
    lessonNumber: 13,
    title: "The power of three",
    description: "Recognise and use rhetorical devices such as the tricolon, anaphora, antithesis and chiasmus to write and deliver memorable, well-structured speeches.",
    vocabulary: [
      { word: "tricolon", meaning: "a series of three parallel words, phrases or clauses", example: "The speech ended with a tricolon: \"We learned, we grew, we belonged.\"", emoji: "3️⃣", arabic: "الثلاثية البلاغية" },
      { word: "anaphora", meaning: "repeating the same word or phrase at the start of successive clauses", example: "Her use of anaphora, beginning each line with \"we will\", made the speech powerful.", emoji: "🔁", arabic: "التكرار الاستهلالي" },
      { word: "antithesis", meaning: "placing two opposite ideas side by side in a balanced structure", example: "\"We arrived as strangers; we leave as friends\" is a classic antithesis.", emoji: "⚖️", arabic: "الطباق / المقابلة" },
      { word: "parallelism", meaning: "using the same grammatical form for items in a series", example: "Good parallelism makes a long list easy to follow and remember.", emoji: "🟰", arabic: "التوازي التركيبي" },
      { word: "rhetorical question", meaning: "a question asked for effect, not to get an answer", example: "The speaker opened with a rhetorical question: \"Who doesn't love the sea?\"", emoji: "❓", arabic: "سؤال بلاغي / استفهام إنكاري" },
      { word: "cadence", meaning: "the rhythm and rise and fall of a speaker's voice", example: "The steady cadence of his voice kept the audience listening.", emoji: "🎵", arabic: "إيقاع الكلام" },
      { word: "rousing", meaning: "making people feel excited and enthusiastic", example: "The coach gave a rousing speech before the final match.", emoji: "🔥", arabic: "مُلهِب للحماس" },
      { word: "oratory", meaning: "the art or skill of public speaking", example: "Classical schools trained young people in oratory and debate.", emoji: "🎤", arabic: "فن الخطابة" },
      { word: "eloquent", meaning: "able to express ideas clearly and beautifully", example: "She is an eloquent speaker who can make complex ideas sound simple.", emoji: "🗣️", arabic: "فصيح / بليغ" },
      { word: "chiasmus", meaning: "repeating ideas or words in reverse order for effect", example: "\"Master your habits before your habits master you\" is an example of chiasmus.", emoji: "🔀", arabic: "العكس البلاغي (التبديل)" },
      { word: "resonate", meaning: "to have special meaning for people and affect them", example: "His message about hard work resonated with the young audience.", emoji: "📣", arabic: "يلقى صدى" },
      { word: "climax", meaning: "the most exciting or powerful point of a speech or story", example: "The speech reached its climax when she announced the new scholarship.", emoji: "⛰️", arabic: "الذروة" },
    ],
    dialogue: [
      { speaker: "Omar", text: "So, Salma, how's the graduation speech coming along?" },
      { speaker: "Salma", text: "Badly. It's accurate, but it's flat. Listen: \"Our degree was difficult and we worked a lot.\"" },
      { speaker: "Omar", text: "True, but nobody will remember it. Try the rule of three: give them three parallel phrases." },
      { speaker: "Salma", text: "\"We studied through power cuts, through exam weeks, through long Ramadan nights.\"" },
      { speaker: "Omar", text: "Much better. That's a tricolon, and repeating \"through\" at the start of each phrase is anaphora. The cadence carries the audience." },
      { speaker: "Salma", text: "Should I add a rhetorical question?" },
      { speaker: "Omar", text: "One, near the start: \"Who among us really believed we would get here?\" Don't overdo it, though, or it sounds like a sales pitch." },
      { speaker: "Salma", text: "And the ending? I want it to be rousing but not cheesy." },
      { speaker: "Omar", text: "Antithesis works well for endings. Contrast two ideas in a balanced structure: \"We arrived as strangers; we leave as colleagues.\"" },
      { speaker: "Salma", text: "I like that. What about \"We did not choose Alexandria; Alexandria chose us\"?" },
      { speaker: "Omar", text: "That's a chiasmus: the key words come back in reverse order. Keep it as your climax. Just check your parallelism elsewhere; last time you wrote \"to listen, reading and to write\"." },
      { speaker: "Salma", text: "\"To listen, to read, to write.\" Three infinitives. You're a hard teacher, Omar." },
    ],
    grammar: {
      title: "Rhetorical devices: tricolon, anaphora, antithesis and parallelism",
      explanation: "Effective speeches rely on patterns that the ear can follow. A tricolon groups three parallel words, phrases or clauses (\"We came, we learned, we changed\"), often building to a climax. Anaphora repeats the same word or phrase at the start of successive clauses; antithesis places contrasting ideas in balanced structures (\"not for ourselves, but for others\"); chiasmus repeats key words in reverse order. All of these depend on grammatical parallelism: items in a series must share the same form, such as all nouns, all -ing forms, all infinitives or all clauses. The most common mistake is faulty parallelism, as in \"She likes reading, to swim and cooks\", which breaks the rhythm and sounds careless. Rhetorical questions, which expect no answer, should be used sparingly.",
      examples: [
        { sentence: "We will rebuild our schools, restore our libraries and renew our faith in learning.", note: "A tricolon of three verb phrases, building to a climax." },
        { sentence: "Every child deserves a teacher; every teacher deserves respect; every school deserves a future.", note: "Anaphora (\"every\") combined with a tricolon." },
        { sentence: "We are not here to be served, but to serve.", note: "Antithesis: two contrasting ideas in a balanced structure." },
        { sentence: "We must master our habits before our habits master us.", note: "Chiasmus: the key words are repeated in reverse order." },
        { sentence: "How long must we wait for clean beaches?", note: "A rhetorical question that invites agreement rather than an answer." },
        { sentence: "Wrong: \"The course taught us to think critically, writing clearly and how to speak with confidence.\"", note: "Faulty parallelism; better: \"to think critically, to write clearly and to speak with confidence\"." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What is Salma's problem with her speech at the start?", options: ["It is too long", "It is accurate but flat", "It contains mistakes", "It is too emotional"], correct: 1 },
      { question: "What does Omar warn about rhetorical questions?", options: ["They are not allowed in graduation speeches", "They must come at the end", "They should always be answered", "Using too many can sound like a sales pitch"], correct: 3 },
      { question: "Which device does Omar recommend for the ending?", options: ["Antithesis", "A long statistic", "A joke", "An apology"], correct: 0 },
      { question: "What was wrong with \"to listen, reading and to write\"?", options: ["It was too formal", "It had only two items", "The items were not in the same grammatical form", "It used anaphora"], correct: 2 },
    ],
    grammarExercises: [
      { question: "Which sentence shows correct parallelism?", options: ["He enjoys hiking, to swim and cycles.", "He enjoys hiking, swimming and cycling.", "He enjoys to hike, swimming and cycling.", "He enjoys hiking, swim and to cycle."], correct: 1 },
      { question: "\"We arrived with questions; we leave with answers.\" This is an example of ___.", options: ["anaphora", "a rhetorical question", "antithesis", "a tricolon"], correct: 2 },
      { question: "\"We will fight for clean water, we will fight for fair prices, we will fight for our children.\" Which device repeats the opening words?", options: ["chiasmus", "antithesis", "litotes", "anaphora"], correct: 3 },
      { question: "Complete the tricolon with the correct form: \"She was brave, honest and ___.\"", options: ["hard-working", "she worked hard", "to work hard", "working hardly"], correct: 0 },
      { question: "Which sentence is a chiasmus?", options: ["We came, we saw, we learned.", "Isn't it time for change?", "Eat to live; do not live to eat.", "Never, never, never give up."], correct: 2 },
      { question: "Why should rhetorical questions be used sparingly?", options: ["They are grammatically incorrect", "Too many make a speech sound manipulative or repetitive", "Audiences must answer them aloud", "They can only be used in writing"], correct: 1 },
    ],
    examQuestions: [
      { question: "Her ___ speech brought the whole audience to its feet.", options: ["rousing", "anaphora", "cadence", "tricolon"], correct: 0 },
      { question: "The speech reached its ___ when she announced the new scholarship.", options: ["cadence", "climax", "oratory", "parallelism"], correct: 1 },
      { question: "Repeating \"we shall\" at the start of several sentences is called ___.", options: ["antithesis", "chiasmus", "anaphora", "climax"], correct: 2 },
      { question: "The rhythm, or rise and fall, of a speaker's voice is called ___.", options: ["anaphora", "oratory", "climax", "cadence"], correct: 3 },
      { question: "Which sentence has faulty parallelism?", options: ["We need patience, courage and vision.", "They promised to listen, to act and to report back.", "The job requires speed, accuracy and being polite.", "She spoke clearly, calmly and confidently."], correct: 2 },
      { question: "Her message about hope really ___ with young people.", options: ["resonated", "eloquent", "rousing", "climaxed at"], correct: 0 },
      { question: "He is an ___ speaker who can explain complex ideas beautifully.", options: ["anaphora", "eloquent", "oratory", "parallel"], correct: 1 },
      { question: "A question asked for effect, not for an answer, is a ___.", options: ["chiasmus", "tricolon", "cadence", "rhetorical question"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "Ancient schools trained students in ___, the art of public speaking.", options: ["oratory", "cadence", "climax", "parallelism"], correct: 0 },
      { question: "Which is a tricolon?", options: ["We tried.", "Learn, practise, succeed.", "Why not?", "Not today, but tomorrow."], correct: 1 },
      { question: "\"Not because it is easy, but because it is right\" is an example of ___.", options: ["anaphora", "a tricolon", "chiasmus", "antithesis"], correct: 3 },
      { question: "Choose the correctly parallel ending: \"Our goals are to reduce waste, to save energy and ___.\"", options: ["protecting the sea", "the sea is protected", "to protect the sea", "protection of sea"], correct: 2 },
    ],
    reading: {
      title: "Why Three Feels Complete",
      text: `Listen carefully to almost any memorable speech and you will begin to hear it: the steady beat of three. Three adjectives, three clauses, three examples, the last one usually a little longer than the others. Speechwriters call it the tricolon, and it is one of the oldest tools in the art of oratory. Classical rhetoric manuals described it more than two thousand years ago, and advertising copywriters still rely on it today. The question is why a pattern so simple should prove so durable.

One explanation is cognitive. Two items invite comparison; they set up a contrast, which is why antithesis so often comes in pairs. Three items, by contrast, suggest a pattern: the smallest number from which the mind can infer a rule. When a speaker says "for our parents, for ourselves, for our children", the listener senses completion. A fourth item would feel like an afterthought; a second item alone would feel like an argument still in progress. The same instinct may explain why so many folk tales feature three brothers, three wishes or three trials.

A second explanation is musical. Speech, unlike writing, cannot be reread. The listener depends on rhythm to know where a sentence is going and when it has arrived. Parallel structures, especially when reinforced by anaphora, create a cadence that allows an audience to anticipate the end of a phrase and, crucially, to remember it. It is no accident that the lines people quote years later tend to be short, balanced and built on repetition.

Hoda Ezzat, who has taught public speaking to university students in Alexandria for over a decade, puts it more practically. "Students arrive believing that eloquence means rare vocabulary," she says. "They write sentences full of impressive words that nobody can follow. I tell them: an audience forgives simple words, but it never forgives a sentence it cannot hold in its head." Her first exercise is to have students rewrite a paragraph of their own speech using no word longer than three syllables, then rebuild its key sentence as a tricolon. The results, she says, are usually more rousing than anything in the original. One student, she recalls, reduced a rambling two-page argument about public parks to a single line, "Parks for children, parks for elders, parks for everyone", and received the loudest applause of the term.

Yet she is equally wary of overuse. A speech in which every point arrives in threes quickly becomes predictable, even comic, and audiences learn to tune out the rhythm instead of hearing the meaning. Rhetorical questions present a similar risk: one well-placed question can draw listeners in, but five in a row begin to sound like a sales pitch. The devices work, she argues, precisely because they stand out against the plainer language around them. "A climax needs a slope to climb," as she likes to say.

Perhaps the deepest lesson of the rule of three is that rhetoric is not decoration added to an argument after the thinking is done. Choosing three examples forces a speaker to decide which three matter most; building an antithesis forces them to clarify exactly what they are contrasting. Form and thought develop together. A speaker who cannot express an idea in a balanced sentence may simply not yet know what the idea is.`,
      questions: [
        { question: "According to the first paragraph, what is a typical feature of a tricolon?", options: ["The first item is the longest", "The last item is often slightly longer", "All the items are questions", "It contains four parts"], correct: 1 },
        { question: "Why, according to the cognitive explanation, do pairs suit antithesis?", options: ["Two items naturally invite comparison or contrast", "Two items are easier to pronounce", "Pairs are always more emotional", "Pairs suggest a complete pattern"], correct: 0 },
        { question: "What does the writer suggest a fourth item in a list would feel like?", options: ["A climax", "A rhetorical question", "An afterthought", "A contrast"], correct: 2 },
        { question: "Why is rhythm more important in speech than in writing?", options: ["Speeches are always longer", "Writers do not use parallelism", "Audiences prefer music", "Listeners cannot go back and reread"], correct: 3 },
        { question: "What misconception do Hoda's students often have?", options: ["That eloquence depends on rare vocabulary", "That speeches should be short", "That rhetorical questions are rude", "That audiences dislike repetition"], correct: 0 },
        { question: "What is the purpose of Hoda's three-syllable exercise?", options: ["To test students' spelling", "To make speeches shorter in minutes", "To force clear language that listeners can follow", "To remove all repetition"], correct: 2 },
        { question: "What does \"tune out\" mean in paragraph 5?", options: ["Sing along", "Stop paying attention", "Change the volume", "Repeat loudly"], correct: 1 },
        { question: "What does Hoda mean by \"A climax needs a slope to climb\"?", options: ["Speeches should be delivered on a stage", "Strong devices need plainer language around them to be effective", "Every speech should end with a question", "Speakers should raise their voices gradually"], correct: 1 },
        { question: "What is the writer's main claim in the final paragraph?", options: ["Rhetoric is merely decoration", "Antithesis is more useful than the tricolon", "Form and thought develop together", "Speakers should avoid balanced sentences"], correct: 2 },
        { question: "What is the overall purpose of the article?", options: ["To explain why the rule of three works and how to use it wisely", "To criticise modern speechwriters", "To advertise a public-speaking course", "To tell the life story of Hoda Ezzat"], correct: 0 },
      ],
    },
    listening: {
      transcript: "Good morning, students. This is a reminder that the annual public-speaking competition will be held in the main hall on the fifteenth of next month. This year's theme is 'The City We Want'. Each speaker will have exactly four minutes; the microphone will be switched off at four minutes and thirty seconds. Judges will award marks for structure, delivery and the use of rhetorical devices, but please remember that clarity matters more than decoration. Registration closes next Thursday. The winner will represent the faculty at the national final in Cairo.",
      questions: [
        { question: "What is this year's theme?", options: ["The Sea and the City", "The City We Want", "Our Future Careers", "Alexandria Past and Present"], correct: 1 },
        { question: "How long should each speech be?", options: ["Four minutes", "Three minutes", "Five minutes", "Four minutes and thirty seconds"], correct: 0 },
        { question: "What happens at four minutes and thirty seconds?", options: ["The judges give marks", "The audience applauds", "The next speaker starts", "The microphone is switched off"], correct: 3 },
        { question: "What do the judges consider more important than decoration?", options: ["Length", "Vocabulary", "Clarity", "Humour"], correct: 2 },
        { question: "What will the winner do?", options: ["Receive a scholarship", "Represent the faculty in Cairo", "Judge next year's contest", "Give a speech at graduation"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "Can rhetorical devices be used to manipulate an audience?", modelAnswer: "Yes, because rhythm and repetition can make a weak argument feel convincing. That is why listeners should ask what is actually being claimed once the applause has stopped.", emoji: "🎭" },
      { question: "Which speech or talk do you remember, and why did it stay with you?", modelAnswer: "I remember a teacher's farewell speech at my school because she told three short stories, each ending with the same sentence. The repetition made the message impossible to forget, even years later.", emoji: "🎤" },
      { question: "Is the rule of three equally effective in Arabic and English rhetoric?", modelAnswer: "Patterns of three exist in both traditions, but Arabic oratory also relies heavily on rhyme and balanced phrasing. English speakers tend to create rhythm through stress and repetition rather than rhyme.", emoji: "🔁" },
    ],
    writingPrompt: "Write a 300-word speech to be delivered at the opening of a new public library in your city. Include at least one tricolon, one example of anaphora, one antithesis and one rhetorical question, and make sure every series of items is grammatically parallel.",
    speakingPrompt: "Deliver a three-minute persuasive speech on why young Egyptians should volunteer in their communities. Use the rule of three at least twice, build to a clear climax and end with a memorable antithesis.",
  },
  "c2-14": {
    levelId: "c2",
    levelLabel: "C2 Proficiency",
    lessonNumber: 14,
    title: "Who is telling the story?",
    description: "Analyse how news writers frame events through agentless passives, nominalisation, reporting verbs and omission, and produce balanced, impartial accounts.",
    vocabulary: [
      { word: "framing", meaning: "the way information is selected and presented to suggest a particular interpretation", example: "The framing of the story made the flood seem like nobody's fault.", emoji: "🖼️", arabic: "التأطير" },
      { word: "slant", meaning: "a way of presenting information that favours one point of view", example: "The report had a clear slant towards the developers.", emoji: "📐", arabic: "انحياز / زاوية منحازة" },
      { word: "loaded", meaning: "(of language) carrying strong emotional or evaluative meaning", example: "Words like \"invasion\" and \"chaos\" are loaded terms when describing tourists.", emoji: "💣", arabic: "مشحون عاطفيًا" },
      { word: "omission", meaning: "something important that has been left out", example: "The omission of the cost from the article was hardly accidental.", emoji: "🕳️", arabic: "إغفال / حذف" },
      { word: "sensationalist", meaning: "presenting news in a shocking way to attract attention", example: "The sensationalist headline exaggerated the size of the fire.", emoji: "🚨", arabic: "مُثير / يميل إلى الإثارة" },
      { word: "impartial", meaning: "not supporting any side; fair", example: "Judges and reporters should both try to remain impartial.", emoji: "⚖️", arabic: "محايد / غير منحاز" },
      { word: "spin", meaning: "presenting information in a way that creates a favourable impression", example: "The company's statement was pure spin designed to hide the losses.", emoji: "🌀", arabic: "التلاعب الإعلامي / تحوير الحقائق" },
      { word: "agenda", meaning: "a set of hidden aims or motives behind someone's actions", example: "Readers began to suspect that the website had its own agenda.", emoji: "🗂️", arabic: "أجندة / أهداف خفية" },
      { word: "euphemism", meaning: "a mild word used instead of an unpleasant or direct one", example: "\"Letting staff go\" is a common euphemism for dismissing workers.", emoji: "🌸", arabic: "تعبير ملطَّف" },
      { word: "attribute", meaning: "to say that something was said, written or caused by a particular person or thing", example: "The quotation was attributed to an unnamed official.", emoji: "🏷️", arabic: "ينسب إلى" },
      { word: "corroborate", meaning: "to support a statement with further evidence", example: "No other witness could corroborate his version of events.", emoji: "🔗", arabic: "يؤيّد بالأدلة / يُثبت" },
      { word: "editorialise", meaning: "to include personal opinion in what should be factual reporting", example: "A good reporter describes events without editorialising.", emoji: "🗯️", arabic: "يُقحم رأيه الشخصي" },
    ],
    dialogue: [
      { speaker: "Laila", text: "Ahmed, look at these two headlines about the building in the Miami district. Same event, completely different stories." },
      { speaker: "Ahmed", text: "Read them to me." },
      { speaker: "Laila", text: "One says \"Residents evacuated as precaution after cracks discovered.\" The other says \"Families forced from homes as officials ignore warnings.\"" },
      { speaker: "Ahmed", text: "The first one sounds almost reassuring. \"As precaution\" frames it as responsible management." },
      { speaker: "Laila", text: "And it's an agentless passive: \"residents evacuated\". By whom? It doesn't say." },
      { speaker: "Ahmed", text: "Whereas the second uses loaded language, \"forced\" and \"ignore\", and attributes blame directly. Is there any evidence that officials were warned?" },
      { speaker: "Laila", text: "It quotes one resident who says he complained last year. Nobody else corroborates it." },
      { speaker: "Ahmed", text: "So the second report is more vivid but possibly sensationalist, and the first may be guilty of omission: it never mentions the complaint at all." },
      { speaker: "Laila", text: "Exactly. Neither is lying, strictly speaking. They're just choosing what to put inside the frame." },
      { speaker: "Ahmed", text: "Notice the reporting verbs, too. The first says the governorate \"confirmed\" the building was safe; the second says it \"claimed\" it was." },
      { speaker: "Laila", text: "\"Claimed\" quietly suggests doubt. The writer is editorialising without ever saying \"I think\"." },
      { speaker: "Ahmed", text: "So an impartial version would need to include the complaint, the official statement and a neutral verb like \"said\"." },
      { speaker: "Laila", text: "And probably an engineer's view. Let's write that version for tomorrow's seminar." },
    ],
    grammar: {
      title: "The grammar of framing: how language shapes a story",
      explanation: "News writers frame events through grammatical and lexical choices, often without stating an opinion. The agentless passive (\"Mistakes were made\", \"Residents were evacuated\") can hide who is responsible, while an active sentence with a named agent assigns responsibility. Nominalisation turns actions into things (\"the closure of the clinic\"), removing both the agent and the time. Reporting verbs carry evaluation: said and stated are neutral, claimed and alleged suggest doubt, admitted implies guilt and revealed implies that something was hidden. Evaluative words (\"so-called\", \"controversial\") and presuppositions (\"Why has the council failed to act?\") push the reader towards a view. A common mistake is to assume that a passive or a nominalisation is automatically neutral; it can be one of the most effective tools of spin.",
      examples: [
        { sentence: "\"The factory dumped waste into the canal.\" vs \"Waste was found in the canal.\"", note: "The active names the agent; the agentless passive removes responsibility." },
        { sentence: "The closure of the clinic has caused widespread anger.", note: "Nominalisation hides who closed it and when." },
        { sentence: "The director admitted that the project was behind schedule.", note: "\"Admitted\" implies the delay was a failing he would rather not confess." },
        { sentence: "The company claims that its emissions are within legal limits.", note: "\"Claims\" signals that the writer doubts the statement." },
        { sentence: "Why has the council failed to repair the road?", note: "Presupposition: the question assumes that the council has failed." },
        { sentence: "The so-called improvement has doubled journey times.", note: "\"So-called\" shows the writer's scepticism." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "How does the first headline frame the evacuation?", options: ["As a responsible precaution", "As a disaster", "As a crime", "As a rumour"], correct: 0 },
      { question: "What does Laila point out about \"residents evacuated\"?", options: ["It is grammatically wrong", "It hides who did the evacuating", "It exaggerates the danger", "It is a direct quotation"], correct: 1 },
      { question: "Why do they suspect the second report may be sensationalist?", options: ["It uses neutral verbs", "It is too short", "Its key claim relies on one uncorroborated resident", "It quotes an engineer"], correct: 2 },
      { question: "What would an impartial version include, according to Ahmed?", options: ["Only the official statement", "Only the resident's complaint", "Emotional adjectives to engage readers", "The complaint, the official statement and a neutral reporting verb"], correct: 3 },
    ],
    grammarExercises: [
      { question: "Which sentence hides the agent most effectively?", options: ["The manager cancelled the contract.", "The contract was cancelled.", "The manager decided to cancel the contract.", "The manager's team cancelled the contract."], correct: 1 },
      { question: "Which reporting verb is the most neutral?", options: ["claimed", "admitted", "said", "alleged"], correct: 2 },
      { question: "Choose the nominalisation: \"The ___ of the bridge caused traffic chaos.\"", options: ["closed", "closing them", "close", "closure"], correct: 3 },
      { question: "\"Why does the company continue to pollute the river?\" What does this question presuppose?", options: ["That the company pollutes the river", "That the river is clean", "That the company has stopped polluting", "That nobody knows about the river"], correct: 0 },
      { question: "Which verb suggests that the information was previously hidden?", options: ["stated", "said", "noted", "revealed"], correct: 3 },
      { question: "In \"The so-called reforms have changed nothing\", the phrase \"so-called\" shows ___.", options: ["the writer's scepticism", "a direct quotation from an official", "approval of the reforms", "uncertainty about spelling"], correct: 0 },
    ],
    examQuestions: [
      { question: "The article had a clear ___: it only interviewed people who opposed the plan.", options: ["slant", "euphemism", "corroboration", "attribute"], correct: 0 },
      { question: "Calling job losses \"restructuring\" is an example of a(n) ___.", options: ["agenda", "slant", "euphemism", "omission"], correct: 2 },
      { question: "A good reporter finds a second source to ___ the story.", options: ["editorialise", "corroborate", "spin", "frame"], correct: 1 },
      { question: "A judge must remain ___ and listen to both sides.", options: ["loaded", "sensationalist", "slanted", "impartial"], correct: 3 },
      { question: "Which sentence uses loaded language?", options: ["The council met on Tuesday.", "The council approved the budget.", "The council quietly pushed through its reckless budget.", "The budget was discussed for two hours."], correct: 2 },
      { question: "The reporter ___ the quotation to an anonymous official.", options: ["attributed", "corroborated", "editorialised", "framed by"], correct: 0 },
      { question: "Leaving out important facts so that a story seems different is called ___.", options: ["impartiality", "omission", "attribution", "cadence"], correct: 1 },
      { question: "\"Waste was dumped in the lake.\" Why might a company prefer this sentence?", options: ["It is shorter", "It sounds more formal", "It uses a stronger verb", "It does not say who dumped the waste"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "The headline was pure ___: \"Killer Waves Terrorise Beach\".", options: ["impartiality", "euphemism", "sensationalism", "corroboration"], correct: 2 },
      { question: "Which reporting verb implies guilt?", options: ["admitted", "said", "explained", "mentioned"], correct: 0 },
      { question: "The website was accused of pushing a hidden ___.", options: ["omission", "agenda", "cadence", "frame"], correct: 1 },
      { question: "The columnist rarely reports facts without ___, adding her own opinions.", options: ["corroborating", "attributing", "framing out", "editorialising"], correct: 3 },
    ],
    reading: {
      title: "Same Rain, Different Stories",
      text: `On a single November night, Alexandria received nearly a month's worth of rain in six hours. By morning, several streets in the eastern districts were underwater, a number of cars had been abandoned, and schools were closed. These facts are not in dispute. What is striking is how differently they were told.

One morning newspaper led with the headline "City Copes as Record Storm Strikes". Its report emphasised the scale of the rainfall, quoted a meteorologist describing the storm as "exceptional", and noted that emergency pumps had been deployed in the worst-affected areas "within hours". A second publication ran "Drowned Streets: Why Does This Happen Every Winter?" Its report opened with a photograph of a woman wading through knee-deep water with her shopping, quoted three frustrated residents and referred to "the city's crumbling drainage network".

Neither report, as far as can be established, contained a false statement. Yet a reader of the first would conclude that a natural event had been managed competently, while a reader of the second would conclude that a predictable failure had been ignored. The difference lies in framing: the selection, emphasis and wording through which events are given meaning. The first frame is meteorological, with the storm as the agent. The second is administrative, with the drainage system, and by implication those responsible for it, as the cause.

Grammar does much of this work quietly. In the first report, the pumps "were deployed", an agentless passive that credits the response without naming anyone who might later be held accountable for delays. In the second, the rhetorical question in the headline carries a presupposition: that this "happens every winter", a claim the article never actually supports with data. The choice of reporting verbs is equally telling. When a governorate spokesperson said the drainage network was being upgraded, the first paper wrote that he "confirmed" the upgrade; the second wrote that he "insisted" on it, a verb that subtly suggests the claim was contested.

Omission is harder to detect, because it leaves no trace on the page. The first report did not mention that the same streets had flooded two years earlier. The second did not mention that the rainfall had been the heaviest recorded in the city for over forty years. Each left out precisely the fact that would have complicated its preferred story. A reader comparing both versions learns far more than a reader of either alone.

Photographs and captions add a further layer. The first newspaper illustrated its report with a wide shot of a pump working beside a flooded roundabout, an image of activity and control. The second chose a close-up of a single, exhausted face. Both pictures were genuine, and both were taken on the same morning, yet each confirmed the story its headline had already told. Images, like verbs, are chosen, and their captions tell readers how to see them.

None of this means that impartial journalism is impossible, or that all reporting is equally slanted. It does mean that readers should approach any account with a set of habitual questions. Who is the grammatical agent of the main events? Whose voices are quoted, and whose are absent? Which verbs introduce statements, and what do they imply? What might a different newspaper have chosen to emphasise? These questions do not require cynicism, only attention. As one veteran editor put it, the question is never simply "Is this true?" but "Is this the whole truth, and who decided where the frame would go?"`,
      questions: [
        { question: "Which facts does the writer say are \"not in dispute\"?", options: ["The cause of the flooding", "The basic events, such as the rainfall and flooded streets", "Who was responsible for the drainage", "The number of injured people"], correct: 1 },
        { question: "What did the first newspaper emphasise?", options: ["The scale of the storm and the quick response", "Residents' anger", "The history of flooding in the city", "The cost of repairs"], correct: 0 },
        { question: "How does the second report frame the event?", options: ["As a natural disaster that no one could prevent", "As a success story", "As a failure of the drainage system", "As a weather forecast"], correct: 2 },
        { question: "Why does the writer mention the phrase \"were deployed\"?", options: ["To praise the quality of the pumps", "To correct a grammatical error", "To show the report was badly written", "To show that the passive credits the response without naming anyone accountable"], correct: 3 },
        { question: "What presupposition does the second headline contain?", options: ["That the flooding happens every winter", "That the storm was exceptional", "That the pumps worked", "That the spokesperson lied"], correct: 0 },
        { question: "What does the verb \"insisted\" suggest?", options: ["The spokesperson was angry", "The claim was perhaps contested", "The upgrade was finished", "The newspaper agreed with him"], correct: 1 },
        { question: "Why is omission \"harder to detect\"?", options: ["It uses complicated grammar", "It only happens in headlines", "Missing information leaves no visible trace", "Readers rarely read whole articles"], correct: 2 },
        { question: "What did the second report omit?", options: ["That residents were frustrated", "That the rainfall was the heaviest in over forty years", "That the drainage network was old", "That schools closed"], correct: 1 },
        { question: "What is the writer's attitude towards journalism in the final paragraph?", options: ["Totally cynical", "Uncritically trusting", "Indifferent", "Cautiously critical, encouraging attentive reading"], correct: 3 },
        { question: "What does the editor's quotation imply?", options: ["Truth is impossible to find", "Readers should consider completeness and who controls the framing", "Editors always tell the whole truth", "Only headlines matter"], correct: 1 },
      ],
    },
    listening: {
      transcript: "Welcome back to 'Read Between the Lines', the podcast about how news works. Today's tip is simple: before you share a story, check who the verbs blame. Take the headline 'Tourists injured as balcony collapses'. Now compare it with 'Hotel ignored safety reports before balcony collapse'. Same accident, but in the first version the balcony seems to have collapsed by itself. Next, look for a second, independent source. If only one outlet is reporting a dramatic claim, wait a day. Finally, notice what is missing: the dates, the numbers, the other side. Three habits, one minute each.",
      questions: [
        { question: "What is the podcast about?", options: ["Cooking", "How news works", "Tourism in Egypt", "Hotel safety laws"], correct: 1 },
        { question: "In the first headline, the balcony seems to have ___.", options: ["been destroyed by tourists", "been repaired", "been inspected", "collapsed by itself"], correct: 3 },
        { question: "What should listeners do if only one outlet reports a dramatic claim?", options: ["Share it immediately", "Contact the journalist", "Wait a day", "Ignore all news"], correct: 2 },
        { question: "Which of these is NOT mentioned as something that might be missing?", options: ["Dates", "Numbers", "The other side", "Photographs"], correct: 3 },
        { question: "How many habits does the presenter recommend?", options: ["Three", "Two", "Four", "Five"], correct: 0 },
      ],
    },
    discussionQuestions: [
      { question: "Is it possible for any news report to be completely impartial?", modelAnswer: "Complete impartiality is probably impossible, because every report involves choosing what to include and what to leave out. However, journalists can be fair by representing different perspectives and separating facts from opinion.", emoji: "⚖️" },
      { question: "How do social media platforms change the way stories are framed?", modelAnswer: "Social media rewards headlines that provoke strong emotions, so frames tend to become more dramatic. At the same time, readers can compare many sources quickly, which makes one-sided framing easier to spot.", emoji: "📱" },
      { question: "What habits help you read news critically?", modelAnswer: "I check whether a second, independent source reports the same facts, and I pay attention to the verbs used to introduce quotations. I also ask whose voices are missing from the story.", emoji: "🔍" },
    ],
    writingPrompt: "Find or imagine two reports of the same local event in Egypt that frame it differently. Write a 350-word analytical essay comparing their headlines, choice of agents, reporting verbs and omissions, and explain what an impartial version would need to include.",
    speakingPrompt: "Take a neutral news fact, such as a rise in public transport fares, and present it twice in under two minutes: once framed positively and once framed negatively. Then explain to your listeners which words and structures created each frame.",
  },

  "c2-15": {
    levelId: "c2",
    levelLabel: "C2 Proficiency",
    lessonNumber: 15,
    title: "Words that belong together",
    description: "Use natural collocations and correct colligation patterns so that your English sounds precise, idiomatic and genuinely proficient, not merely correct.",
    vocabulary: [
      { word: "bitterly disappointed", meaning: "extremely disappointed", example: "The fans were bitterly disappointed when the match was cancelled.", emoji: "😞", arabic: "خائب الأمل بشدّة" },
      { word: "highly unlikely", meaning: "very improbable", example: "It is highly unlikely that the ferry will leave on time in this wind.", emoji: "🤏", arabic: "مستبعد جدًا" },
      { word: "deeply rooted", meaning: "firmly established over a long time", example: "Hospitality is a deeply rooted tradition in Egyptian villages.", emoji: "🌳", arabic: "متجذّر بعمق" },
      { word: "pose a threat", meaning: "to be a possible danger", example: "Rising sea levels pose a serious threat to the northern coast.", emoji: "⚠️", arabic: "يشكّل تهديدًا" },
      { word: "draw a conclusion", meaning: "to decide what is true after considering the evidence", example: "It is too early to draw any firm conclusions from the survey.", emoji: "🧩", arabic: "يستخلص نتيجة" },
      { word: "meet a deadline", meaning: "to finish something by the time it is due", example: "The team worked through the weekend to meet the deadline.", emoji: "⏰", arabic: "يلتزم بالموعد النهائي" },
      { word: "raise awareness", meaning: "to make more people know about an issue", example: "The campaign aims to raise awareness of plastic pollution in the Mediterranean.", emoji: "📢", arabic: "يرفع الوعي" },
      { word: "sharp increase", meaning: "a sudden, large rise", example: "There has been a sharp increase in rents near the university.", emoji: "📈", arabic: "ارتفاع حاد" },
      { word: "strike a balance", meaning: "to find a fair compromise between two things", example: "Parents must strike a balance between freedom and discipline.", emoji: "⚖️", arabic: "يحقّق التوازن" },
      { word: "heavy traffic", meaning: "a large number of vehicles moving slowly", example: "We were stuck in heavy traffic on the Corniche for an hour.", emoji: "🚗", arabic: "زحام مروري شديد" },
      { word: "take into account", meaning: "to consider something when making a decision", example: "The planners failed to take into account the needs of elderly residents.", emoji: "🧮", arabic: "يأخذ في الاعتبار" },
      { word: "conduct research", meaning: "to carry out a formal study", example: "The university will conduct research into water use in the Delta.", emoji: "🔬", arabic: "يجري بحثًا" },
    ],
    dialogue: [
      { speaker: "Hassan", text: "Farida, the client says the English brochure is \"correct but strange\". Can you look at it with me?" },
      { speaker: "Farida", text: "Sure. First line: \"Alexandria has a strong history.\" Grammatically fine, but we'd say \"a rich history\" or \"a long history\"." },
      { speaker: "Hassan", text: "That's the problem everywhere. \"Visitors can do a tour of the catacombs.\" Shouldn't it be \"take a tour\"?" },
      { speaker: "Farida", text: "Yes, or \"go on a tour\". And here: \"There is strong traffic in summer.\" Native speakers say \"heavy traffic\"." },
      { speaker: "Hassan", text: "How do translators learn all this? You can't find it in a grammar book." },
      { speaker: "Farida", text: "Mostly from reading, and from corpora. I check which words actually occur together. \"Highly unlikely\" is common, for example, but \"highly impossible\" isn't." },
      { speaker: "Hassan", text: "What about this: \"We insist to offer the best service\"?" },
      { speaker: "Farida", text: "That's colligation, the grammatical pattern a word prefers. \"Insist\" takes \"on\" plus -ing: \"We insist on offering the best service.\"" },
      { speaker: "Hassan", text: "And \"discuss about the history of the city\"?" },
      { speaker: "Farida", text: "Just \"discuss the history\". No preposition. People add \"about\" by analogy with \"talk about\"." },
      { speaker: "Hassan", text: "This is going to take a while. Can we still meet the deadline on Thursday?" },
      { speaker: "Farida", text: "If we strike a balance between perfection and speed, yes. I'll take your notes into account and send a revised draft tomorrow." },
    ],
    grammar: {
      title: "Collocation and colligation: the company words keep",
      explanation: "Collocation describes the words that naturally occur together: we make a decision but do research, we say heavy rain and heavy traffic but strong wind, and we are bitterly disappointed or highly unlikely to agree. Breaking these partnerships rarely causes misunderstanding, but it immediately marks writing as unnatural. Colligation describes the grammatical patterns a word prefers: insist on + -ing, accuse someone of + -ing, it's no use + -ing, the reason for + noun, and discuss + direct object. At C2 level, accuracy increasingly depends on these preferences rather than on general rules. Common mistakes include \"do a mistake\", \"make research\", \"strong traffic\", \"discuss about\" and \"insist to do\". Learn new words together with their partners and patterns, not alone.",
      examples: [
        { sentence: "The committee is highly unlikely to approve the plan before June.", note: "Adverb + adjective collocation: \"highly\" goes with likely and unlikely, not with \"impossible\"." },
        { sentence: "Rising sea levels pose a serious threat to the Delta.", note: "Verb + noun collocation: we pose (not make) a threat." },
        { sentence: "She insisted on paying for everyone's koshari.", note: "Colligation: insist + on + -ing form." },
        { sentence: "They accused the contractor of using cheap materials.", note: "Colligation: accuse + object + of + -ing." },
        { sentence: "We need to strike a balance between growth and conservation.", note: "Fixed verb + noun collocation." },
        { sentence: "The reason for the delay was a technical fault.", note: "Colligation: the reason for + noun (or the reason why + clause)." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What is the client's complaint about the brochure?", options: ["It contains grammar mistakes", "It is correct but sounds strange", "It is too short", "It has no pictures"], correct: 1 },
      { question: "What does Farida suggest instead of \"strong traffic\"?", options: ["thick traffic", "big traffic", "heavy traffic", "hard traffic"], correct: 2 },
      { question: "How does Farida say she learns natural word combinations?", options: ["From grammar books only", "By asking the client", "By translating word for word", "Through reading and checking corpora"], correct: 3 },
      { question: "What is wrong with \"We insist to offer the best service\"?", options: ["\"Insist\" should be followed by \"on\" + -ing", "It should be in the passive", "\"Offer\" is the wrong verb", "It needs a rhetorical question"], correct: 0 },
    ],
    grammarExercises: [
      { question: "The government plans to ___ research into renewable energy.", options: ["make", "do up", "conduct", "perform at"], correct: 2 },
      { question: "I was ___ disappointed by the final result.", options: ["bitterly", "strongly", "heavily", "highly"], correct: 0 },
      { question: "They accused him ___ the documents.", options: ["for losing", "of losing", "to lose", "about losing"], correct: 1 },
      { question: "Which sentence is correct?", options: ["We discussed about the plan.", "We discussed on the plan.", "We discussed for the plan.", "We discussed the plan."], correct: 3 },
      { question: "Pollution ___ a serious threat to marine life.", options: ["poses", "makes", "does", "gives"], correct: 0 },
      { question: "It's no use ___ about it now; the decision has been made.", options: ["to complain", "complaining", "complain", "for complaining"], correct: 1 },
    ],
    examQuestions: [
      { question: "The campaign aims to ___ awareness of water conservation.", options: ["rise", "raise", "lift up", "grow"], correct: 1 },
      { question: "There has been a ___ increase in rents this year.", options: ["sharp", "heavy", "strong", "tall"], correct: 0 },
      { question: "These traditions are ___ rooted in village life.", options: ["highly", "bitterly", "deeply", "heavily"], correct: 2 },
      { question: "We worked all night to ___ the deadline.", options: ["reach at", "make up", "do", "meet"], correct: 3 },
      { question: "From the evidence, we can ___ a clear conclusion.", options: ["draw", "make up", "do", "take on"], correct: 0 },
      { question: "Which sentence contains a collocation error?", options: ["She made a decision quickly.", "He did a mistake in the test.", "They took a photo of the citadel.", "We had a long conversation."], correct: 1 },
      { question: "Planners must ___ into account the needs of elderly residents.", options: ["put", "bring", "take", "keep"], correct: 2 },
      { question: "The reason ___ his absence was illness.", options: ["of", "about", "to", "for"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "It is ___ unlikely that the trains will run on time today.", options: ["highly", "deeply", "bitterly", "heavily"], correct: 0 },
      { question: "We need to ___ a balance between work and rest.", options: ["hit", "make", "strike", "beat"], correct: 2 },
      { question: "Drivers face ___ traffic on the Corniche every evening.", options: ["strong", "heavy", "big", "thick"], correct: 1 },
      { question: "The students insisted ___ the exam date.", options: ["to change", "for changing", "change", "on changing"], correct: 3 },
    ],
    reading: {
      title: "Why Strong Tea but Not Powerful Tea?",
      text: `Ask an English speaker why we drink strong tea but not powerful tea, and you will probably receive a puzzled look followed by a confident non-answer: "It just sounds wrong." Yet a powerful computer is perfectly acceptable, while a strong computer sounds odd. There is no logical rule at work here, no grammar-book principle that a diligent learner could memorise. There is only habit: millions of speakers, over centuries, repeatedly choosing the same partners for the same words.

Linguists call these habitual partnerships collocations, and they are among the most stubborn obstacles facing advanced learners. A student who has mastered every tense and conditional may still write that she "made a research" or that a policy "did a big damage". Neither sentence is incomprehensible. Both, however, instantly reveal that the writer is not a native speaker, in much the way that an accent reveals someone's origin. At C2 level, where grammatical errors have largely disappeared, collocation is often what separates fluent writing from writing that is merely correct.

Youssef Abdelaziz, who trains translators in Alexandria, believes the problem is partly the way vocabulary is taught. "Learners collect words like coins," he says, "one at a time, each with its translation. But words do not live alone. They live in neighbourhoods." He encourages his students to record not just a new word but the company it keeps: not simply "threat", but "pose a threat", "a serious threat" and "under threat"; not simply "decision", but "make", "reach" and "take" a decision, and "a difficult" or "controversial" one.

Equally important, in his view, is colligation: the grammatical environment a word prefers. Some verbs insist on a particular preposition (rely on, consist of, object to); some require a gerund rather than an infinitive (avoid doing, risk losing); some nouns favour a particular structure (the reason for something, the reason why something happened). Arabic-speaking learners often transfer patterns from their first language, producing phrases such as "married with" or "depend from", which seem natural to them precisely because the Arabic equivalents take a different preposition.

The good news is that learners today have tools that earlier generations lacked. Large collections of authentic texts, known as corpora, allow anyone to check in seconds whether "heavy rain" is more frequent than "strong rain" (it is, by a wide margin) or which adverbs most commonly come before "disappointed" (bitterly, deeply and extremely lead the list). Youssef asks his students to consult a corpus whenever a phrase "feels translated". Over time, he says, they develop an instinct that no dictionary definition could give them. Some of his former students now check collocations almost automatically, the way a careful driver checks the mirror.

He also recommends reading in a single field for a sustained period. A student who reads twenty articles on marine biology will meet "coral reef", "marine ecosystem" and "endangered species" so often that the combinations become automatic. Reading widely builds general fluency; reading deeply in one area builds the precise, specialised collocations that professional writing demands.

Still, he warns against perfectionism. Collocations shift over time and vary between regions and registers; what sounds stiff in conversation may be standard in an academic article. And creative writers deliberately break collocations to surprise their readers: a "loud silence", a "generous storm". The goal is not to eliminate every unusual combination, but to make sure that unusual choices are deliberate. "Break the rule," Youssef tells his students, "but only after you know which rule you are breaking."`,
      questions: [
        { question: "What point does the writer make with \"strong tea\" and \"powerful computer\"?", options: ["Collocations follow strict logical rules", "Collocations depend on habit rather than logic", "Tea is stronger than computers", "English has too many adjectives"], correct: 1 },
        { question: "According to paragraph 2, what do collocation errors reveal?", options: ["That the writer is not a native speaker", "That the writer cannot understand English", "That the text is a translation", "That the writer is careless with tenses"], correct: 0 },
        { question: "What does Youssef mean when he says learners \"collect words like coins\"?", options: ["They spend too much money on books", "They learn words one by one, in isolation", "They only learn valuable words", "They forget words quickly"], correct: 1 },
        { question: "Which is given as an example of a verb that requires a gerund?", options: ["rely on", "consist of", "avoid", "object to"], correct: 2 },
        { question: "Why do Arabic speakers sometimes write \"married with\"?", options: ["Because they learn British English", "Because of dictionary errors", "Because it is more formal", "Because of patterns transferred from Arabic"], correct: 3 },
        { question: "What is a corpus, according to the text?", options: ["A large collection of authentic texts", "A type of dictionary for children", "A grammar rule", "A translation app"], correct: 0 },
        { question: "What does Youssef ask students to do when a phrase \"feels translated\"?", options: ["Delete it", "Ask a native speaker", "Consult a corpus", "Replace it with a synonym"], correct: 2 },
        { question: "Why does the writer mention \"a loud silence\"?", options: ["As an example of a common error", "To show that collocations never change", "As a typical academic phrase", "As an example of a deliberate creative break"], correct: 3 },
        { question: "What is implied by \"Break the rule, but only after you know which rule you are breaking\"?", options: ["Rules should never be broken", "Creative choices should be conscious, not accidental", "Students should ignore collocations", "Only teachers may break rules"], correct: 1 },
        { question: "What is the main purpose of the article?", options: ["To explain collocation and colligation and how learners can master them", "To criticise native speakers", "To advertise a translation course", "To argue that grammar is unimportant"], correct: 0 },
      ],
    },
    listening: {
      transcript: "Hi Mariam, it's Karim. I've read your essay on urban gardens, and the ideas are excellent. A few collocation points before you submit it. In paragraph two you wrote 'make a research'; it should be 'do research' or 'conduct research', and remember that 'research' is uncountable. In paragraph three, 'strong rain' should be 'heavy rain'. And in your conclusion, 'we must discuss about solutions' doesn't need 'about'. Otherwise the grammar is nearly perfect. Fix those three things and it's ready to go.",
      questions: [
        { question: "What is Mariam's essay about?", options: ["Urban gardens", "Public transport", "Climate change in Sinai", "Beach tourism"], correct: 0 },
        { question: "What does Karim think of her ideas?", options: ["They need more research", "They are excellent", "They are too simple", "They are off-topic"], correct: 1 },
        { question: "What should replace \"make a research\"?", options: ["make researches", "do a research", "create research", "conduct research"], correct: 3 },
        { question: "Which correction does Karim make in paragraph three?", options: ["\"strong wind\" to \"heavy wind\"", "\"big rain\" to \"strong rain\"", "\"strong rain\" to \"heavy rain\"", "\"heavy traffic\" to \"strong traffic\""], correct: 2 },
        { question: "What does Karim say about her grammar?", options: ["It is nearly perfect", "It needs a lot of work", "It is too informal", "He did not check it"], correct: 0 },
      ],
    },
    discussionQuestions: [
      { question: "Why do collocation errors remain even when a learner's grammar is excellent?", modelAnswer: "Collocations are based on habit rather than rules, so they cannot be worked out logically. Learners need extensive exposure to authentic English before the natural combinations start to feel automatic.", emoji: "🧩" },
      { question: "Which Arabic patterns most often cause colligation mistakes in English?", modelAnswer: "Prepositions cause the most trouble, because Arabic verbs often take different prepositions from their English equivalents. For example, learners may say \"married with\" or \"depend from\" because they are translating directly.", emoji: "🔤" },
      { question: "Should learners worry about collocations in everyday conversation?", modelAnswer: "In casual conversation an unusual collocation rarely causes problems, so fluency matters more. In professional writing, however, natural collocations make a strong impression and are worth careful attention.", emoji: "💬" },
    ],
    writingPrompt: "Write a 300-word article for a university magazine on the challenges of living in a large Egyptian city. Use at least ten strong collocations from this lesson (such as pose a threat, heavy traffic and strike a balance) and at least four verbs with their correct grammatical patterns.",
    speakingPrompt: "Talk for two minutes about a major change in your neighbourhood over the last decade. Consciously use at least eight collocations, such as a sharp increase, deeply rooted and raise awareness, and ask a partner to note any unnatural combinations.",
  },

  "c2-16": {
    levelId: "c2",
    levelLabel: "C2 Proficiency",
    lessonNumber: 16,
    title: "With regard to, in light of",
    description: "Use formal multi-word expressions such as with regard to, in light of and with a view to accurately and appropriately in professional and academic writing.",
    vocabulary: [
      { word: "with regard to", meaning: "concerning; about (formal)", example: "With regard to your recent enquiry, we are pleased to confirm your booking.", emoji: "📩", arabic: "فيما يتعلّق بـ" },
      { word: "in light of", meaning: "considering (especially new information)", example: "In light of the new figures, the board has revised its forecast.", emoji: "💡", arabic: "في ضوء" },
      { word: "in view of", meaning: "because of; considering", example: "In view of the bad weather, the ceremony will be held indoors.", emoji: "👁️", arabic: "نظرًا لـ" },
      { word: "on behalf of", meaning: "as the representative of someone", example: "I am writing on behalf of the whole department to thank you.", emoji: "🤝", arabic: "نيابةً عن" },
      { word: "by virtue of", meaning: "because of; as a result of (a quality or right)", example: "She was appointed by virtue of her long experience in the field.", emoji: "🏅", arabic: "بحكم / بموجب" },
      { word: "in accordance with", meaning: "following a rule, law or agreement", example: "All refunds are made in accordance with our published policy.", emoji: "📏", arabic: "وفقًا لـ" },
      { word: "with a view to", meaning: "with the aim of (followed by -ing)", example: "The company is expanding with a view to entering the Gulf market.", emoji: "🔭", arabic: "بهدف / بغية" },
      { word: "notwithstanding", meaning: "despite (very formal)", example: "Notwithstanding these difficulties, the project was completed on time.", emoji: "🧱", arabic: "على الرغم من" },
      { word: "in the event of", meaning: "if a particular situation happens", example: "In the event of fire, do not use the lifts.", emoji: "🚒", arabic: "في حال / في حالة" },
      { word: "on the grounds that", meaning: "for the reason that", example: "Her application was rejected on the grounds that it arrived late.", emoji: "📜", arabic: "على أساس أنّ / بحجّة أنّ" },
      { word: "in conjunction with", meaning: "together with; in cooperation with", example: "The festival is organised in conjunction with the Ministry of Culture.", emoji: "🔗", arabic: "بالتعاون مع" },
      { word: "in terms of", meaning: "regarding a particular aspect", example: "In terms of cost, the second option is far more attractive.", emoji: "📊", arabic: "من حيث" },
    ],
    dialogue: [
      { speaker: "Omar", text: "Nour, I've drafted the email to the hotel in Hurghada about the conference, but I think it's too chatty." },
      { speaker: "Nour", text: "Let's see. \"About the booking, because of the storm warning we want to move the dates.\"" },
      { speaker: "Omar", text: "Exactly. It sounds like a text message." },
      { speaker: "Nour", text: "Try: \"With regard to our booking, and in light of the recent storm warning, we would like to request a change of dates.\"" },
      { speaker: "Omar", text: "That's much more formal. What's the difference between \"in light of\" and \"in view of\"?" },
      { speaker: "Nour", text: "They're very close; both mean \"considering\". \"In light of\" often refers to new information: a report, a warning, a recent event." },
      { speaker: "Omar", text: "OK. And I need to say I'm writing for the managing director." },
      { speaker: "Nour", text: "\"I am writing on behalf of Mr Hassan Shoukry, Managing Director.\" Not \"in behalf of\", and not \"on the behalf of\"." },
      { speaker: "Omar", text: "Then I want to say we hope to keep our deposit. Is \"with a view to keep the deposit\" right?" },
      { speaker: "Nour", text: "Nearly. \"With a view to\" is followed by -ing: \"with a view to retaining the deposit\". The \"to\" is a preposition there." },
      { speaker: "Omar", text: "That's tricky. Should I mention the contract?" },
      { speaker: "Nour", text: "Yes: \"In accordance with clause 7 of our agreement, changes requested in the event of severe weather incur no penalty.\"" },
      { speaker: "Omar", text: "Perfect. I'll send it to you for approval before lunch." },
    ],
    grammar: {
      title: "Formal multi-word expressions (complex prepositions)",
      explanation: "Formal writing relies on multi-word expressions that work as single prepositions or connectors: with regard to, in light of, in view of, on behalf of, by virtue of, in accordance with, in the event of, in conjunction with and in terms of. Most are followed by a noun phrase or an -ing form: \"In the event of fire, use the stairs.\" Some introduce a full clause instead: on the grounds that, in view of the fact that. In with a view to, \"to\" is a preposition, so it takes -ing: \"with a view to expanding\", never \"with a view to expand\". Fixed forms must be exact: \"with regard to\" or \"as regards\", not \"in regards of\"; \"in light of\", not \"in light with\". Use these expressions to add precision, but avoid stacking several in one sentence, which makes prose heavy and bureaucratic.",
      examples: [
        { sentence: "With regard to your recent enquiry, we are pleased to confirm availability.", note: "Introduces the topic; followed by a noun phrase." },
        { sentence: "In light of the new figures, the board has revised its forecast.", note: "Refers to newly available information that justifies a change." },
        { sentence: "The company is expanding its fleet with a view to entering the Gulf market.", note: "\"With a view to\" + -ing expresses purpose." },
        { sentence: "In the event of a delay, passengers will be offered a full refund.", note: "Means \"if there is\"; followed by a noun." },
        { sentence: "Her application was rejected on the grounds that it arrived after the deadline.", note: "Followed by a full clause (that + subject + verb)." },
        { sentence: "Notwithstanding these difficulties, the project was completed on time.", note: "A very formal alternative to \"despite\"." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "Why does Omar want Nour to look at his email?", options: ["It is too long", "It sounds too chatty", "It contains the wrong dates", "It is addressed to the wrong hotel"], correct: 1 },
      { question: "According to Nour, \"in light of\" often refers to ___.", options: ["new information or recent events", "future plans", "personal feelings", "past mistakes"], correct: 0 },
      { question: "What is the correct form after \"with a view to\"?", options: ["The base form, e.g. keep", "The past participle, e.g. kept", "The -ing form, e.g. retaining", "The to-infinitive, e.g. to keep"], correct: 2 },
      { question: "What does clause 7 of the agreement say, according to Nour?", options: ["Deposits are never returned", "Weather has no effect on bookings", "Changes must be made a month in advance", "Changes requested because of severe weather incur no penalty"], correct: 3 },
    ],
    grammarExercises: [
      { question: "The factory was closed ___ that it had broken safety regulations.", options: ["in view", "on the grounds", "with regard", "in light"], correct: 1 },
      { question: "We are investing in training ___ improving customer service.", options: ["with a view to", "in the event of", "on behalf of", "by virtue"], correct: 0 },
      { question: "Which is correct?", options: ["In regards of your letter, ...", "In light with the report, ...", "With regard to your letter, ...", "On regard to your letter, ..."], correct: 2 },
      { question: "___ fire, do not use the lifts.", options: ["On behalf of", "With a view to", "In accordance of", "In the event of"], correct: 3 },
      { question: "She was given the role ___ her long experience in the field.", options: ["by virtue of", "on the grounds", "with a view of", "in event of"], correct: 0 },
      { question: "___ the bad weather, the ceremony went ahead as planned.", options: ["In the event of", "Notwithstanding", "On behalf of", "With a view to"], correct: 1 },
    ],
    examQuestions: [
      { question: "I am writing ___ the whole team to thank you.", options: ["on behalf of", "in terms of", "by virtue of", "in view of"], correct: 0 },
      { question: "All waste must be disposed of ___ local regulations.", options: ["with a view to", "in accordance with", "on the grounds of", "in event of"], correct: 1 },
      { question: "The festival is organised ___ the Ministry of Culture.", options: ["notwithstanding", "on the grounds that", "in conjunction with", "in the event of"], correct: 2 },
      { question: "___ cost, the second option is far cheaper.", options: ["On behalf of", "In the event of", "With a view to", "In terms of"], correct: 3 },
      { question: "The new hospital wing was built with a view to ___ waiting times.", options: ["reduce", "reducing", "reduced", "be reduced"], correct: 1 },
      { question: "___ the recent accidents, the council has lowered the speed limit.", options: ["In light of", "On behalf of", "In terms of", "With a view to"], correct: 0 },
      { question: "Which sentence is incorrect?", options: ["In view of the delay, we apologise.", "With regard to the fees, there is no change.", "We are saving with a view to buy a flat.", "In the event of rain, the match will be postponed."], correct: 2 },
      { question: "He was excused from the course ___ his previous qualifications.", options: ["with a view to", "in the event of", "notwithstanding to", "by virtue of"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "___ the high demand, we have extended our opening hours.", options: ["In view of", "On behalf of", "In terms of", "With a view to"], correct: 0 },
      { question: "The request was refused ___ it was incomplete.", options: ["in light of", "with regard to", "in terms of", "on the grounds that"], correct: 3 },
      { question: "___ your complaint, we have spoken to the staff involved.", options: ["In the event of", "With regard to", "With a view to", "By virtue that"], correct: 1 },
      { question: "Which expression is closest in meaning to \"despite\"?", options: ["in accordance with", "on behalf of", "notwithstanding", "in conjunction with"], correct: 2 },
    ],
    reading: {
      title: "The Letter Writer of Ibrahimiya",
      text: `Every Friday after the noon prayer, a small queue forms outside the ground-floor flat of Hassan Abdel-Rahman in the Ibrahimiya district of Alexandria. His neighbours bring envelopes, forms and half-finished letters: a complaint to the water company, a request to a university registrar, an appeal against a parking fine. Hassan, who spent thirty-four years drafting correspondence for a government department, reads each document slowly, asks a few questions and then writes, in a clear and slightly old-fashioned hand, the version that will actually be sent.

He is often asked what his secret is. "There is no secret," he says. "Formal language is a set of tools, like a carpenter's. You only need to know which tool fits which job." The tools he means are the fixed expressions of official English and Arabic: with regard to, in light of, on behalf of, in accordance with. To the untrained ear they can sound pompous, but Hassan insists that, used properly, each has a precise function. "With regard to" announces a topic. "In light of" introduces new information that justifies a change. "In accordance with" points to a rule. "On behalf of" makes clear that the writer is speaking for someone else and has the authority to do so.

His favourite example is a letter he helped a young widow write to a bank several years ago. Her first draft ran to two emotional pages and never stated what she wanted. Hassan reduced it to six sentences. The crucial one read: "In accordance with the terms of the joint account, and in light of the enclosed death certificate, I request that the account be transferred to my sole name." "Every phrase did a job," he recalls. "One pointed to the contract, one to the evidence, and the verb said exactly what she wanted. The bank replied within a week."

Yet Hassan is equally critical of the way formal expressions can be abused. In his career, he read countless documents in which such phrases were piled on top of each other until the meaning disappeared entirely, sentences such as "With regard to the matter in question, and in view of the considerations referred to above, notwithstanding the provisions previously mentioned, it is deemed appropriate…". Such writing, he says, is not formal but defensive: its purpose is to avoid responsibility, not to communicate. "When a letter is hard to understand," he observes, "ask yourself whether it was written to inform you or to protect its author."

His rule of thumb is simple. Use a formal expression only when it is more precise than the everyday alternative, and never use two where one will do. "In the event of" is useful in a contract because it defines a condition exactly; in a note to a friend, "if" is perfectly adequate. Formality, he believes, should signal respect for the reader, not distance from them.

Younger neighbours sometimes ask whether such skills still matter when most communication happens through apps and online forms. Hassan's answer is that the forms have changed but the principle has not. An online complaint box rewards the same qualities as a handwritten letter: a clear topic, a reference to the relevant rule, the evidence, and a precise request. "The screen is new," he says. "The reader on the other side is the same busy person."

When asked whether he ever tires of the work, Hassan laughs. He receives no payment, only gratitude and, occasionally, a plate of basbousa. But he sees the Friday queue as a small act of justice. "Institutions speak a particular language," he says. "People who cannot speak it are often ignored. If I can translate them into it, they have a fairer chance of being heard."`,
      questions: [
        { question: "What do Hassan's neighbours bring to him?", options: ["Food to sell", "Documents and letters that need improving", "Books to borrow", "Furniture to repair"], correct: 1 },
        { question: "How does Hassan describe formal language?", options: ["As a secret code", "As unnecessary decoration", "As a sign of intelligence", "As a set of tools for different jobs"], correct: 3 },
        { question: "According to Hassan, what does \"in light of\" do?", options: ["Introduces new information that justifies a change", "Announces a topic", "Points to a rule", "Shows the writer's authority"], correct: 0 },
        { question: "What was the problem with the widow's first draft?", options: ["It was too short", "It was written in the wrong language", "It was emotional and never stated her request", "It was addressed to the wrong bank"], correct: 2 },
        { question: "What does \"Every phrase did a job\" suggest about the final letter?", options: ["It was very long", "Each expression had a specific purpose", "It used humorous language", "It was copied from a template"], correct: 1 },
        { question: "How does Hassan view sentences with many stacked formal phrases?", options: ["As admirably formal", "As typical of good contracts", "As defensive writing that avoids responsibility", "As necessary in all official letters"], correct: 2 },
        { question: "What is Hassan's rule of thumb?", options: ["Use as many formal expressions as possible", "Never use formal expressions", "Use formal language only with friends", "Use a formal expression only when it is more precise"], correct: 3 },
        { question: "Why does he say \"if\" is adequate in a note to a friend?", options: ["Because friends do not read carefully", "Because precision about conditions matters less in informal contexts", "Because \"in the event of\" is grammatically wrong", "Because notes must be short"], correct: 1 },
        { question: "What is Hassan's view of online forms and apps?", options: ["They have made formal writing unnecessary", "They reward the same qualities as a good letter", "They are too difficult for most people", "They should be replaced by handwritten letters"], correct: 1 },
        { question: "What does Hassan imply in the final paragraph?", options: ["Institutions should stop using formal language", "Helping people use institutional language gives them fairer access", "Most people speak institutional language well", "He would like to be paid for his work"], correct: 1 },
      ],
    },
    listening: {
      transcript: "Thank you for calling the Alexandria Port Authority customer line. Please note that, in light of scheduled maintenance works, the online clearance system will be unavailable on Friday between 6 a.m. and 2 p.m. In the event of an urgent shipment during this period, please contact the duty office directly. With regard to fees, all charges will continue to be calculated in accordance with the published tariff. We apologise for any inconvenience and thank you for your patience.",
      questions: [
        { question: "Why will the online system be unavailable?", options: ["Because of a strike", "Because of scheduled maintenance", "Because of a public holiday", "Because of bad weather"], correct: 1 },
        { question: "When will the system be unavailable?", options: ["On Friday from 6 a.m. to 2 p.m.", "All day on Saturday", "On Friday from 2 p.m. to 6 p.m.", "Every weekend"], correct: 0 },
        { question: "What should callers do in the event of an urgent shipment?", options: ["Wait until Saturday", "Send an email", "Contact the duty office directly", "Use the online system"], correct: 2 },
        { question: "How will fees be calculated?", options: ["At a discount", "At double the normal rate", "By negotiation", "In accordance with the published tariff"], correct: 3 },
        { question: "Which expression in the message means \"if there is\"?", options: ["in light of", "with regard to", "in the event of", "in accordance with"], correct: 2 },
      ],
    },
    discussionQuestions: [
      { question: "When does formal language help communication, and when does it hinder it?", modelAnswer: "Formal language helps when it adds precision, for instance by defining conditions in a contract. It hinders communication when expressions are stacked so heavily that the reader cannot find the main point.", emoji: "📜" },
      { question: "Do institutions communicate clearly with ordinary citizens?", modelAnswer: "Some institutions have improved by publishing simple guides and online forms, but many official letters are still difficult to understand. Clearer language would save time for both citizens and employees.", emoji: "🏛️" },
      { question: "Should schools still teach formal letter writing in the age of messaging apps?", modelAnswer: "Yes, because important decisions about jobs, housing and money are still made through formal correspondence. Knowing the conventions gives young people confidence and a fairer chance of being taken seriously.", emoji: "✉️" },
    ],
    writingPrompt: "Write a formal email of 250–300 words to a university registrar requesting a deferral of your exams for medical reasons. Use at least six formal multi-word expressions from this lesson, such as with regard to, in light of and in accordance with, without stacking them unnecessarily.",
    speakingPrompt: "Role-play a two-minute formal phone call in which you speak on behalf of your company to reschedule a meeting with a client. Use expressions such as in view of, with a view to and in the event of naturally and accurately.",
  },
  "c2-17": {
    levelId: "c2",
    levelLabel: "C2 Proficiency",
    lessonNumber: 17,
    title: "The long view",
    description: "Build cohesion across long texts using previews, transitions, encapsulating nouns, lexical chains and consistent terminology so that readers never lose the thread.",
    vocabulary: [
      { word: "signpost", meaning: "a word or phrase that shows the reader where a text is going", example: "Phrases such as \"In the next section\" act as signposts for the reader.", emoji: "🪧", arabic: "مؤشّر نصّي / علامة إرشادية" },
      { word: "coherent", meaning: "logical and well organised, so that ideas fit together", example: "Her argument was coherent from the first page to the last.", emoji: "🧠", arabic: "متماسك منطقيًا / مترابط" },
      { word: "thread", meaning: "the main line of an argument or story that connects its parts", example: "I lost the thread of the lecture halfway through.", emoji: "🧵", arabic: "خيط الفكرة / تسلسلها" },
      { word: "digression", meaning: "a part of a text or talk that moves away from the main subject", example: "After a long digression about his childhood, the speaker returned to his topic.", emoji: "↪️", arabic: "استطراد" },
      { word: "transition", meaning: "a passage that moves the reader from one section or idea to the next", example: "A smooth transition links the history section to the analysis.", emoji: "🌉", arabic: "انتقال" },
      { word: "overarching", meaning: "covering or connecting all the parts of something", example: "The overarching theme of the book is the relationship between people and the sea.", emoji: "🌈", arabic: "شامل / جامع" },
      { word: "lexical chain", meaning: "a series of repeated or related words that keeps a topic visible", example: "The words \"canal\", \"irrigation\" and \"water\" form a lexical chain through the report.", emoji: "⛓️", arabic: "سلسلة معجمية" },
      { word: "foreground", meaning: "to make something the most noticeable or important part", example: "The documentary foregrounds the voices of local fishermen.", emoji: "🔦", arabic: "يُبرز / يضع في الصدارة" },
      { word: "recurring", meaning: "happening or appearing again and again", example: "Loss is a recurring theme in her short stories.", emoji: "🔄", arabic: "متكرّر" },
      { word: "cohesive", meaning: "having parts that are clearly linked by language", example: "Pronouns and linking words help make a paragraph cohesive.", emoji: "🧲", arabic: "متماسك لغويًا" },
      { word: "preview", meaning: "to tell readers in advance what a text will cover", example: "The introduction previews the three main sections of the report.", emoji: "🗺️", arabic: "يعرض مسبقًا / يمهّد" },
      { word: "culminate", meaning: "to reach a final, most important point", example: "The week of events culminated in a concert on the Corniche.", emoji: "🏔️", arabic: "يبلغ ذروته / ينتهي بـ" },
    ],
    dialogue: [
      { speaker: "Dr Karim", text: "Mariam, I've read chapter three. The individual paragraphs are excellent, but as a whole it's hard to follow." },
      { speaker: "Mariam", text: "I was afraid of that. It's forty pages, and I kept losing the thread myself." },
      { speaker: "Dr Karim", text: "The main problem is signposting. The reader never knows where you're going. Start with a short paragraph that previews the chapter's structure." },
      { speaker: "Mariam", text: "Something like \"This chapter first examines the Italianate villas, then turns to the 1930s apartment blocks\"?" },
      { speaker: "Dr Karim", text: "Exactly. And at each major transition, look back and forward: \"Having established how the villas were financed, I now consider how they were used.\"" },
      { speaker: "Mariam", text: "Doesn't that feel repetitive?" },
      { speaker: "Dr Karim", text: "In a short essay, perhaps. In a forty-page chapter, it's a courtesy to the reader. Another issue: you keep starting paragraphs with \"This\"." },
      { speaker: "Mariam", text: "Is that wrong?" },
      { speaker: "Dr Karim", text: "Not in itself, but \"This shows\"... this what? Use an encapsulating noun: \"This shift in taste\", \"This pattern of investment\". It tells the reader exactly what you're referring to." },
      { speaker: "Mariam", text: "And the section on the tram lines? Is it a digression?" },
      { speaker: "Dr Karim", text: "Only because you haven't connected it to your overarching argument. Show how the tram shaped where people built, and it becomes part of the chain." },
      { speaker: "Mariam", text: "One more thing: I use \"heritage\", \"legacy\" and \"patrimony\" interchangeably to avoid repetition." },
      { speaker: "Dr Karim", text: "Don't. In academic writing a key term should stay consistent. Switching makes readers wonder whether you mean three different things." },
    ],
    grammar: {
      title: "Cohesion in extended texts: signposting, encapsulation and lexical chains",
      explanation: "Long texts need cohesion at the level of sections and paragraphs, not just sentences. Signposting tells readers where they are: previews (\"This chapter first examines…\"), retrospective links (\"As shown above…\") and transitions (\"Having established X, I now turn to Y\"). Encapsulating nouns summarise a previous stretch of text and carry it forward: \"This shift\", \"Such a policy\", \"These findings\". Information flows best when sentences begin with given information and end with new information. Lexical chains (repetition, synonyms and related words) keep the topic visible, but key technical terms should remain consistent. Common mistakes are a vague \"This\" or \"It\" with no clear referent, starting every sentence with a linker such as \"Moreover\", and \"elegant variation\" that confuses readers by changing key terms.",
      examples: [
        { sentence: "This chapter first examines the origins of the policy, then evaluates its effects, and finally considers alternatives.", note: "A preview that maps the structure of the section." },
        { sentence: "Having outlined the historical background, I now turn to the economic consequences.", note: "A transition that looks back and forward at the same time." },
        { sentence: "Rents in the city centre doubled within five years. This sudden rise pushed many families to the suburbs.", note: "An encapsulating noun phrase (\"This sudden rise\") replaces a vague \"This\"." },
        { sentence: "The project was funded by a local foundation. The foundation's main aim was to preserve traditional crafts.", note: "Given information (the foundation) comes first; new information comes at the end." },
        { sentence: "As noted in Section 2, the survey covered only urban schools.", note: "A retrospective signpost reminds readers of an earlier point." },
        { sentence: "Weak: \"Moreover, prices rose. Furthermore, wages fell. In addition, jobs disappeared.\"", note: "Over-use of linkers; better to connect the ideas through content and encapsulating nouns." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What is Dr Karim's main criticism of chapter three?", options: ["The paragraphs are badly written", "The chapter as a whole is hard to follow", "It is too short", "It has no references"], correct: 1 },
      { question: "What does Dr Karim suggest putting at the start of the chapter?", options: ["A long quotation", "A list of sources", "A paragraph previewing its structure", "A summary of chapter two"], correct: 2 },
      { question: "Why does he object to paragraphs that start with \"This shows\"?", options: ["\"This\" is too informal", "It is grammatically wrong", "It always makes sentences too long", "The reader may not know what \"this\" refers to"], correct: 3 },
      { question: "Why should Mariam not switch between \"heritage\", \"legacy\" and \"patrimony\"?", options: ["Readers might think she means different things", "These words are too informal", "They are spelled differently in American English", "Her supervisor dislikes long words"], correct: 0 },
    ],
    grammarExercises: [
      { question: "Which sentence is a retrospective signpost?", options: ["As discussed in the previous section, ...", "This chapter will examine ...", "Finally, I will consider ...", "In the next section, ..."], correct: 0 },
      { question: "\"Unemployment among graduates rose by 12%. ___ has prompted calls for reform.\" Choose the best option.", options: ["It", "This", "This increase", "Which"], correct: 2 },
      { question: "\"The museum opened in 1892.\" Which next sentence best follows the given-new principle?", options: ["In 1892, a collection was donated.", "Its collection grew rapidly during the next decade.", "A rapid growth happened to a collection.", "Rapidly grew, during the next decade, the collection."], correct: 1 },
      { question: "What is \"elegant variation\"?", options: ["Using different linkers in each paragraph", "Varying sentence length", "Using formal vocabulary", "Changing key terms to avoid repetition, which can confuse readers"], correct: 3 },
      { question: "___ examined the causes, we can now evaluate possible solutions.", options: ["Having", "To have", "Have", "Had been"], correct: 0 },
      { question: "Which is a preview signpost?", options: ["As mentioned earlier, ...", "This section will first outline ... and then ...", "In conclusion, ...", "Moreover, ..."], correct: 1 },
    ],
    examQuestions: [
      { question: "The essay was ___: every paragraph followed logically from the last.", options: ["coherent", "recurring", "digressive", "overarching"], correct: 0 },
      { question: "The speaker went off on a long ___ about his childhood, which had nothing to do with the topic.", options: ["thread", "digression", "signpost", "transition"], correct: 1 },
      { question: "The ___ theme of the book is the relationship between people and the sea.", options: ["coherent", "cohesive", "overarching", "culminated"], correct: 2 },
      { question: "The festival's week of events ___ in a concert on the Corniche.", options: ["foregrounded", "previewed", "recurred", "culminated"], correct: 3 },
      { question: "Rents doubled. This ___ forced many students to share flats.", options: ["it", "increase", "which", "rise up"], correct: 1 },
      { question: "Which word describes an idea that appears again and again?", options: ["recurring", "overarching", "coherent", "digressive"], correct: 0 },
      { question: "The introduction should ___ the main points that the essay will cover.", options: ["digress", "culminate", "preview", "recur"], correct: 2 },
      { question: "Phrases like \"As noted above\" act as ___ that guide the reader.", options: ["digressions", "chains", "threads", "signposts"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "I lost the ___ of the argument halfway through the lecture.", options: ["thread", "signpost", "transition", "preview"], correct: 0 },
      { question: "The smooth ___ between sections made the report easy to read.", options: ["digressions", "culminations", "transitions", "recurrings"], correct: 2 },
      { question: "The documentary ___ the voices of local fishermen rather than officials.", options: ["digresses", "foregrounds", "culminates", "recurs"], correct: 1 },
      { question: "The repetition of \"water\", \"river\", \"flood\" and \"irrigation\" forms a ___ that keeps the topic clear.", options: ["digression", "transition", "preview", "lexical chain"], correct: 3 },
    ],
    reading: {
      title: "Maps for Readers",
      text: `Anyone who has walked through the old streets of Alexandria without a map knows the particular frustration of being nearly lost. Each street is pleasant enough, but you cannot tell whether you are approaching the sea or moving away from it, or whether the café you passed ten minutes ago is behind you or, somehow, ahead. Reading a long, poorly organised text produces exactly the same feeling. Every paragraph may be well written, yet the reader has no sense of direction.

Writing instructors use the term cohesion for the linguistic features that hold a text together, and much of the standard advice concerns short spans: pronouns that refer clearly, linking words that signal contrast or addition. In extended texts such as dissertations, reports and long-form journalism, these local ties are necessary but not sufficient. A reader who is forty pages into a report needs to know not only how this sentence connects to the previous one, but how this section connects to the argument as a whole. What is needed, in other words, is a map.

The most obvious features of such a map are signposts. A preview at the start of a chapter tells readers which territory will be covered and in what order. Transitions between sections remind them where they have been and announce where they are going: "Having examined the causes of coastal erosion, this report now turns to possible responses." Retrospective references, such as "as noted in Section 2", allow writers to build on earlier points without repeating them at length. To a writer, these phrases can feel mechanical. To a tired reader, they are a lifeline.

Less visible, but equally important, are the devices that keep a topic in focus across many pages. Encapsulating nouns gather up a preceding stretch of text and carry it forward: after a paragraph describing rising rents, falling wages and lengthening commutes, a phrase such as "these pressures" allows the writer to treat three ideas as a single object of discussion. Lexical chains, networks of repeated and related words, perform a similar function. A report on water policy that consistently returns to "irrigation", "canals", "allocation" and "shortage" signals, without announcing it, that its focus has not shifted.

Paradoxically, one of the commonest threats to cohesion comes from a well-intentioned rule taught in many schools: avoid repetition. Writers anxious not to repeat a key term may refer to "heritage" in one paragraph, "legacy" in the next and "patrimony" in a third. In fiction, such variation may be harmless or even pleasing. In analytical writing, it invites the reader to wonder whether three different concepts are being discussed. Consistent terminology is not a failure of style; it is a promise that the subject remains the same.

The order of information within sentences matters too. Readers process a text most easily when each sentence begins with something they already know and ends with something new, which then becomes the starting point for the next sentence. A paragraph built this way moves forward like a relay race, each runner handing the baton to the next. A paragraph that ignores the pattern forces the reader to stop, look back and work out how each new sentence connects to what came before.

None of these devices can rescue a text that has no clear overarching argument. Signposts cannot point to a destination that does not exist, and transitions cannot connect sections that have no logical relationship. Cohesion, in this sense, is the visible surface of coherence: the underlying sense that every part of a text contributes to a single purpose. Writers who struggle to signpost their work are often discovering, uncomfortably, that they are not yet sure where it is going. The struggle is useful. Drawing the map frequently reveals that the territory needs to be redesigned.`,
      questions: [
        { question: "Why does the writer begin with the image of walking without a map?", options: ["To describe Alexandria's tourist attractions", "To compare it with reading a poorly organised text", "To complain about street signs", "To suggest buying a guidebook"], correct: 1 },
        { question: "According to paragraph 2, local cohesive ties in long texts are ___.", options: ["unnecessary", "more important than structure", "necessary but not sufficient", "only used in journalism"], correct: 2 },
        { question: "What is the function of a preview?", options: ["To summarise the conclusion", "To list the references", "To introduce a digression", "To tell readers what will be covered and in what order"], correct: 3 },
        { question: "The word \"lifeline\" in paragraph 3 suggests that signposts are ___.", options: ["essential help for readers", "dangerous for writers", "boring to read", "only needed at the end"], correct: 0 },
        { question: "What does the phrase \"these pressures\" illustrate?", options: ["A rhetorical question", "An encapsulating noun phrase", "A digression", "Elegant variation"], correct: 1 },
        { question: "How does a lexical chain signal that the focus has not shifted?", options: ["By repeating and returning to related words", "By using many linkers", "By using shorter sentences", "By including headings"], correct: 0 },
        { question: "Why does the writer call the rule \"avoid repetition\" a threat?", options: ["It makes texts too long", "It leads writers to vary key terms and confuse readers", "It is never taught in schools", "It only applies to fiction"], correct: 1 },
        { question: "What does the relay race comparison illustrate?", options: ["Writing should be done quickly", "Each sentence should pass known information on to the next", "Paragraphs should be very short", "Texts need several authors"], correct: 1 },
        { question: "What does the writer imply about writers who struggle to signpost their work?", options: ["They are lazy", "They should use more linking words", "They should write shorter texts", "They may not yet have a clear argument"], correct: 3 },
        { question: "What is the tone of the article?", options: ["Analytical and instructive", "Sarcastic and dismissive", "Nostalgic and sentimental", "Urgent and alarmed"], correct: 0 },
      ],
    },
    listening: {
      transcript: "Good afternoon. Today's lecture falls into three parts. I'll begin by reviewing what we said last week about the growth of the cotton trade in the nineteenth century. I'll then turn to the main topic for today, which is how that trade reshaped the port of Alexandria. Finally, I'll consider what remains of that period in the city today. As I mentioned last week, the reading list has been updated, so please check the portal. Right, having set out the plan, let's begin with a quick review.",
      questions: [
        { question: "How many parts does the lecture have?", options: ["Two", "Three", "Four", "Five"], correct: 1 },
        { question: "What will the lecturer do first?", options: ["Review last week's topic on the cotton trade", "Discuss modern Alexandria", "Hand out the reading list", "Answer questions"], correct: 0 },
        { question: "What is the main topic of today's lecture?", options: ["The history of cotton farming", "Life in modern Alexandria", "How the cotton trade reshaped the port of Alexandria", "Nineteenth-century architecture"], correct: 2 },
        { question: "What does the lecturer remind students about?", options: ["An exam date", "A field trip", "A new lecture room", "The updated reading list"], correct: 3 },
        { question: "What does \"having set out the plan\" signal?", options: ["A transition from the preview to the content", "The end of the lecture", "A digression", "A question to the audience"], correct: 0 },
      ],
    },
    discussionQuestions: [
      { question: "Why might signposting feel repetitive to writers but helpful to readers?", modelAnswer: "Writers already know the structure of their text, so explicit signposts seem unnecessary to them. Readers, however, meet the ideas for the first time and rely on those signals to understand how each part fits the whole.", emoji: "🗺️" },
      { question: "Is it ever acceptable to vary key terms in academic writing?", modelAnswer: "It can be acceptable when the terms are genuinely synonymous and the context makes this clear. For central concepts, however, it is safer to stay consistent, because readers may assume that a new word signals a new idea.", emoji: "📚" },
      { question: "How do you plan a long piece of writing before you start?", modelAnswer: "I usually write my main argument in one sentence and then list the sections that support it. This outline helps me see whether each part contributes to the overarching purpose before I begin drafting.", emoji: "✏️" },
    ],
    writingPrompt: "Write the introduction (about 200 words) and one transitional paragraph (about 120 words) for an imagined 5,000-word report on the future of public transport in Alexandria. Include a clear preview, a retrospective link, a forward-looking transition and at least two encapsulating noun phrases.",
    speakingPrompt: "Give a four-minute talk on a topic you know well, structured in three clear parts. Begin with a spoken preview, use explicit transitions between the parts, and end by linking your conclusion back to the point you made at the start.",
  },

  "c2-18": {
    levelId: "c2",
    levelLabel: "C2 Proficiency",
    lessonNumber: 18,
    title: "As the saying goes",
    description: "Recognise, interpret and use allusions and cultural references accurately, adapting them for your audience and explaining Egyptian references to international readers.",
    vocabulary: [
      { word: "allusion", meaning: "an indirect reference to a well-known story, person, text or event", example: "The title is an allusion to a famous Greek myth.", emoji: "🔖", arabic: "تلميح / إشارة ضمنية" },
      { word: "Achilles' heel", meaning: "a single weakness that can lead to failure", example: "Poor customer service is the company's Achilles' heel.", emoji: "🦶", arabic: "نقطة الضعف (كعب أخيل)" },
      { word: "Pandora's box", meaning: "something that, once started, causes many unexpected problems", example: "Changing the rules for one student could open Pandora's box.", emoji: "📦", arabic: "صندوق باندورا (باب للمتاعب)" },
      { word: "Herculean", meaning: "needing enormous strength or effort", example: "Cleaning the old archive by hand was a Herculean task.", emoji: "💪", arabic: "شاقّ جدًا / هرقلي" },
      { word: "Pyrrhic victory", meaning: "a win that costs the winner so much that it is hardly worth it", example: "The company won the court case, but the legal fees made it a Pyrrhic victory.", emoji: "🏳️", arabic: "نصر باهظ الثمن" },
      { word: "Trojan horse", meaning: "something that seems harmless but is used to cause harm from inside", example: "The free app turned out to be a Trojan horse for collecting personal data.", emoji: "🐴", arabic: "حصان طروادة" },
      { word: "Sisyphean", meaning: "(of a task) endless and impossible to complete", example: "Keeping the beach clean in summer feels like a Sisyphean task.", emoji: "🪨", arabic: "عبثي لا ينتهي (كعمل سيزيف)" },
      { word: "eponym", meaning: "a word that comes from the name of a person", example: "\"Sandwich\" is an eponym; it comes from the title of an English earl.", emoji: "🏷️", arabic: "لفظ مشتق من اسم علم" },
      { word: "proverbial", meaning: "referred to in a well-known saying; famous as an example", example: "He was the proverbial last person you would expect to complain.", emoji: "📜", arabic: "مضروب به المثل" },
      { word: "Catch-22", meaning: "a situation in which you cannot win because of contradictory rules", example: "You need experience to get a job, but you need a job to get experience: it's a Catch-22.", emoji: "🔁", arabic: "حلقة مفرغة / مأزق لا مخرج منه" },
      { word: "the lion's share", meaning: "the largest part of something", example: "The eldest brother took the lion's share of the workload.", emoji: "🦁", arabic: "نصيب الأسد" },
      { word: "sour grapes", meaning: "pretending not to want something only because you cannot have it", example: "His criticism of the prize sounded like sour grapes.", emoji: "🍇", arabic: "اللي ما يطولش العنب يقول عليه حامض" },
    ],
    dialogue: [
      { speaker: "Youssef", text: "Salma, my British manager wrote that our new pricing model could \"open Pandora's box\". Is that good or bad?" },
      { speaker: "Salma", text: "Bad, I'm afraid. In Greek mythology Pandora opened a jar, or box, and released all the troubles of the world. It means starting something that causes endless problems." },
      { speaker: "Youssef", text: "He also called our delivery delays our \"Achilles' heel\"." },
      { speaker: "Salma", text: "That's our one fatal weakness. Achilles was invincible except for his heel." },
      { speaker: "Youssef", text: "These allusions assume you know the stories. Nobody taught me about Achilles at school in Tanta." },
      { speaker: "Salma", text: "That's the risk with cultural references: they only work if the audience shares the background. But Egyptians do the same thing. If I say someone is \"like Goha and his donkey\", everyone here understands." },
      { speaker: "Youssef", text: "True! Whatever Goha does, people criticise him. Is there an English equivalent?" },
      { speaker: "Salma", text: "Roughly, \"You can't please everyone.\" That's a proverb rather than an allusion, though." },
      { speaker: "Youssef", text: "My manager also said that winning the contract at that price would be a Pyrrhic victory." },
      { speaker: "Salma", text: "King Pyrrhus won a battle but lost so many soldiers that the victory ruined him. So it's a win that costs too much." },
      { speaker: "Youssef", text: "So, to borrow his style, should I tell him our pricing isn't a Trojan horse?" },
      { speaker: "Salma", text: "Only if you mean it isn't secretly harmful! And be careful: one allusion is elegant; three in one email is showing off." },
    ],
    grammar: {
      title: "Allusion and cultural reference: introducing, adapting and using them",
      explanation: "An allusion is an indirect reference to a story, person, text or saying that the writer expects readers to recognise: a Herculean task, an Achilles' heel, a Trojan horse. Writers often signal allusions with framing phrases such as as the saying goes, to borrow a phrase from…, to paraphrase… or a modern-day…, and they frequently adapt them (\"less a Trojan horse than a Trojan pony\"). Adjectives formed from names keep their capital letter (Herculean, Kafkaesque, Orwellian), and fixed forms must be exact: \"Achilles' heel\", \"the lion's share\". The main risks are mixing two allusions (\"opening the Trojan horse\"), misusing one (a Pyrrhic victory is not simply a great victory) and assuming knowledge the audience does not share. Use them sparingly, and choose references your readers know.",
      examples: [
        { sentence: "Rebuilding the old tram network would be a Herculean task.", note: "An adjective formed from a name (Hercules) keeps its capital letter." },
        { sentence: "To borrow a phrase from Aesop, his dismissal of the prize sounded like sour grapes.", note: "A framing phrase that names the source of the allusion." },
        { sentence: "Reliable funding is the project's Achilles' heel.", note: "A fixed form with an apostrophe; it means a single fatal weakness." },
        { sentence: "The free app turned out to be a Trojan horse for collecting users' data.", note: "An allusion to something that looks harmless but brings harm inside." },
        { sentence: "As the saying goes, it's the last straw that breaks the camel's back.", note: "A framing phrase introducing a well-known proverb." },
        { sentence: "The team won the final but lost three players to injury: a Pyrrhic victory if ever there was one.", note: "Correct use: a victory that costs the winner too much." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What does Youssef's manager mean by \"open Pandora's box\"?", options: ["Start something that will cause many problems", "Discover a valuable secret", "Launch a successful product", "Solve an old problem"], correct: 0 },
      { question: "Why does Youssef find these allusions difficult?", options: ["His English grammar is weak", "He did not learn the background stories at school", "His manager writes too quickly", "They are written in Greek"], correct: 1 },
      { question: "What Egyptian example does Salma give of a shared cultural reference?", options: ["The lion's share", "King Pyrrhus", "Goha and his donkey", "The Trojan horse"], correct: 2 },
      { question: "What is Salma's final advice?", options: ["Use as many allusions as possible", "Avoid all allusions in business", "Translate allusions into Arabic", "One allusion is elegant, but too many is showing off"], correct: 3 },
    ],
    grammarExercises: [
      { question: "Which sentence uses \"Pyrrhic victory\" correctly?", options: ["They won easily, a real Pyrrhic victory.", "The company won the lawsuit, but the legal fees bankrupted it: a Pyrrhic victory.", "It was a Pyrrhic victory because nobody was hurt.", "A Pyrrhic victory is a win celebrated with fireworks."], correct: 1 },
      { question: "Which is written correctly?", options: ["his Achilles' heel", "his achilles heel", "his Achille's heel", "his Achilles heels'"], correct: 0 },
      { question: "Which phrase signals that an allusion follows?", options: ["As a result,", "On the other hand,", "To borrow a phrase from Aesop,", "In the event of"], correct: 2 },
      { question: "What is wrong with \"Approving the scheme would open a Trojan horse\"?", options: ["\"Trojan\" should not have a capital letter", "It uses the wrong tense", "Nothing; it is correct", "It mixes two different allusions"], correct: 3 },
      { question: "Clearing the city's archives by hand was a ___ task.", options: ["herculean small", "Herculean", "Hercules", "Hercule's"], correct: 1 },
      { question: "He said he never wanted the promotion anyway, but it was clearly ___.", options: ["sour grapes", "the lion's share", "a Trojan horse", "an Achilles' heel"], correct: 0 },
    ],
    examQuestions: [
      { question: "The eldest brother took ___ of the inheritance.", options: ["the lion's share", "a Pyrrhic victory", "sour grapes", "Pandora's box"], correct: 0 },
      { question: "You can't get a job without experience, and you can't get experience without a job. It's a real ___.", options: ["Trojan horse", "Achilles' heel", "Catch-22", "eponym"], correct: 2 },
      { question: "Keeping the beach clean in summer feels ___: as soon as it's clean, it's dirty again.", options: ["proverbial", "Pyrrhic", "eponymous", "Sisyphean"], correct: 3 },
      { question: "\"Sandwich\" is an ___; it comes from the title of an English earl.", options: ["allusion", "eponym", "proverb", "Achilles' heel"], correct: 1 },
      { question: "His speech contained a subtle ___ to a famous poem.", options: ["allusion", "illusion", "elusion", "allocation"], correct: 0 },
      { question: "The new law might ___ of legal problems that nobody can control.", options: ["take the lion's share", "be sour grapes", "open Pandora's box", "win a Pyrrhic victory"], correct: 2 },
      { question: "He was the ___ last person you would expect to complain.", options: ["Sisyphean", "proverbial", "Herculean", "Pyrrhic"], correct: 1 },
      { question: "What is the biggest risk when using cultural references?", options: ["They are always too formal", "They make texts too short", "They are grammatically incorrect", "The audience may not share the background knowledge"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "The hidden fees turned the cheap offer into a ___.", options: ["lion's share", "Trojan horse", "Catch-22", "sour grape"], correct: 1 },
      { question: "Poor time management is my ___.", options: ["Pandora's box", "Pyrrhic victory", "Achilles' heel", "Sisyphean"], correct: 2 },
      { question: "An indirect reference to a well-known story is called an ___.", options: ["allusion", "eponym", "euphemism", "anaphora"], correct: 0 },
      { question: "Rebuilding the library after the fire was a ___ effort that took ten years.", options: ["sour", "proverbial", "Pyrrhic", "Herculean"], correct: 3 },
    ],
    reading: {
      title: "Lost in Allusion",
      text: `The first time Laila Sabry was asked to translate a British novel into Arabic, she expected the difficulties to lie in the long sentences and unfamiliar vocabulary. Instead, she found herself stuck on a single line of dialogue. A tired mother, surveying the ruins of her kitchen after her children have tried to bake a cake, sighs: "Well, that's Pandora's box opened." Every word was easy. The meaning, for most of her future Arabic readers, would be invisible.

Allusions work like private jokes between a writer and a reader. They compress a whole story into a phrase, trusting the reader to unpack it. When an English writer calls a task Herculean, a weakness an Achilles' heel or a victory Pyrrhic, they are drawing on a shared stock of Greek myth, history and literature that many English-speaking readers absorbed at school, often without noticing. The effect is economical and, when it succeeds, quietly pleasurable: the reader feels included in a cultural conversation.

The difficulty is that this stock is not universal. Laila's options, she explains, were all imperfect. She could translate the allusion literally and add a footnote about Pandora: accurate, but a footnote in the middle of a family argument kills the scene. She could replace it with an Arabic equivalent, perhaps an expression about opening a door that cannot be closed: natural, but it would erase the Englishness of the character. Or she could simply state the meaning: "Now the trouble has started." Clear, but flat. In the end she chose a fourth path, a short phrase that kept Pandora's name but made the meaning obvious from the context, trusting readers to infer the rest.

Working in the opposite direction, from Arabic into English, presents mirror-image problems. Egyptian writing is rich in references that local readers recognise instantly: the misadventures of Goha, lines of classical poetry, sayings so familiar that half a phrase is enough to evoke the whole. "If I translate 'Goha's nail' literally," Laila says, "English readers will imagine a piece of hardware." The story behind it, about a man who sells his house but keeps ownership of a single nail in the wall so that he has an excuse to return whenever he likes, is what gives the expression its sting. Without the story, the allusion is merely strange.

These dilemmas reveal something about allusion itself. It is not simply a decorative feature of style but a test of membership. A reader who recognises the reference is, in that moment, an insider; a reader who does not is reminded that they are outside. Skilled writers use this effect deliberately, sometimes to create intimacy with a particular audience, sometimes to signal their own learning. Careless writers use it without realising that they have excluded half their readers.

For learners of English at an advanced level, Laila's advice is twofold. First, become curious about the stories behind expressions: knowing why a task is Sisyphean makes the word memorable and helps you use it precisely. Second, when you write for an international audience, choose your allusions as carefully as you would choose a gift. Ask whether the recipient will recognise it, whether it will mean the same thing to them, and whether a plainer phrase might, after all, be the kinder choice.`,
      questions: [
        { question: "What surprised Laila about translating her first British novel?", options: ["The long sentences were the hardest part", "A simple line containing an allusion caused the greatest difficulty", "The vocabulary was too technical", "The publisher rejected her work"], correct: 1 },
        { question: "What does the writer compare allusions to?", options: ["Private jokes between writer and reader", "Mathematical formulas", "Footnotes in a textbook", "Road signs"], correct: 0 },
        { question: "Why did Laila reject the footnote option?", options: ["It was inaccurate", "It was too expensive to print", "It would interrupt the scene", "Her editor disliked footnotes"], correct: 2 },
        { question: "What was the disadvantage of replacing the allusion with an Arabic equivalent?", options: ["It would be grammatically wrong", "It would be too long", "Readers would not understand it", "It would remove the character's Englishness"], correct: 3 },
        { question: "What did Laila finally do?", options: ["She deleted the line", "She kept Pandora's name and made the meaning clear from context", "She used a long footnote", "She replaced it with a Goha story"], correct: 1 },
        { question: "Why would a literal translation of \"Goha's nail\" fail in English?", options: ["English has no word for \"nail\"", "It is offensive in English", "Readers would not know the story that gives it meaning", "It is too short"], correct: 2 },
        { question: "What does the story of Goha's nail describe?", options: ["A man who builds a house from nails", "A man who keeps a small claim as an excuse to return", "A carpenter who loses his tools", "A man who sells nails in the market"], correct: 1 },
        { question: "In paragraph 5, allusion is called \"a test of membership\" because ___.", options: ["recognising it marks a reader as an insider", "only club members can read books", "it is tested in exams", "it requires a library card"], correct: 0 },
        { question: "Why does Laila compare choosing allusions to choosing a gift?", options: ["Because gifts are expensive", "Because allusions should be wrapped in quotation marks", "Because gifts are traditionally given at Eid", "Because writers should consider what the recipient will recognise and value"], correct: 3 },
        { question: "What is the writer's overall attitude towards allusion?", options: ["It should be banned from international writing", "It is powerful but should be used with awareness of the audience", "It is only useful in poetry", "It is always a sign of showing off"], correct: 1 },
      ],
    },
    listening: {
      transcript: "Welcome to 'Word Roots'. This week's expression is 'sour grapes'. It comes from one of Aesop's fables: a fox tries again and again to reach some grapes hanging high on a vine. When he fails, he walks away saying they were probably sour anyway. Today we say 'sour grapes' when someone pretends not to want something only because they couldn't get it. Interestingly, Egyptians use almost exactly the same image: whoever can't reach the grapes says they're sour. Next week: why we call a very difficult task 'Herculean'.",
      questions: [
        { question: "What is the name of the programme?", options: ["Word Roots", "Fable Time", "Language Today", "Proverbs of the World"], correct: 0 },
        { question: "Where does \"sour grapes\" come from?", options: ["A Greek myth about Hercules", "One of Aesop's fables", "A Shakespeare play", "An Egyptian folk tale"], correct: 1 },
        { question: "Why did the fox say the grapes were sour?", options: ["He had tasted them", "Another animal told him", "He could not reach them", "They were not ripe yet"], correct: 2 },
        { question: "When do we use \"sour grapes\" today?", options: ["When food tastes bad", "When someone praises a rival", "When something is too expensive", "When someone pretends not to want what they couldn't get"], correct: 3 },
        { question: "What will next week's programme be about?", options: ["The word \"Herculean\"", "The Trojan horse", "Arabic proverbs", "The lion's share"], correct: 0 },
      ],
    },
    discussionQuestions: [
      { question: "Should writers avoid allusions when writing for an international audience?", modelAnswer: "Not entirely, because a well-chosen allusion can be vivid and memorable. However, writers should choose references that are widely known or make the meaning clear from context, so that no reader feels excluded.", emoji: "🌍" },
      { question: "Which Egyptian cultural references would be hardest to explain to a foreign friend?", modelAnswer: "Stories of Goha would be difficult, because each saying depends on knowing a particular anecdote. Lines from famous Egyptian films are even harder, since they rely on the actor's delivery and the context of the scene.", emoji: "🧆" },
      { question: "How can learning the stories behind English expressions improve your English?", modelAnswer: "Knowing the story makes an expression easier to remember and helps you use it accurately. Once you know the legend of Sisyphus, for example, you will never confuse a Sisyphean task with one that is merely difficult.", emoji: "📖" },
    ],
    writingPrompt: "Write a 300-word opinion column for an English-language magazine in Egypt about a challenge facing your city. Include at least three well-known allusions or cultural references (Greek, literary or Egyptian), introduce at least one with a framing phrase, and make the meaning clear for international readers.",
    speakingPrompt: "Tell a two-minute story from Egyptian folklore, such as a tale of Goha, to an international audience. Then explain the expression or lesson that comes from it and suggest the closest English equivalent, discussing how far the two really match.",
  },
  "c2-19": {
    levelId: "c2",
    levelLabel: "C2 Proficiency",
    lessonNumber: 19,
    title: "Thinking on your feet",
    description: "Take part confidently in unscripted debates and discussions, buying time, interrupting politely, holding the floor and conceding points gracefully.",
    vocabulary: [
      { word: "think on your feet", meaning: "to react and make decisions quickly and well", example: "Good interpreters have to think on their feet when a speaker changes topic.", emoji: "⚡", arabic: "يفكّر بسرعة وبديهة" },
      { word: "cut in", meaning: "to interrupt someone who is speaking", example: "Sorry to cut in, but I think that figure is out of date.", emoji: "✋", arabic: "يقاطع" },
      { word: "hold the floor", meaning: "to keep speaking and stop others from taking a turn", example: "The chair let her hold the floor for ten minutes.", emoji: "🎙️", arabic: "يحتفظ بالكلمة" },
      { word: "play devil's advocate", meaning: "to argue the opposite view to test an argument", example: "I agree with you, but let me play devil's advocate for a moment.", emoji: "😈", arabic: "يتبنّى الرأي المعاكس لاختبار الحجة" },
      { word: "off the cuff", meaning: "without preparation", example: "He answered the journalist's questions off the cuff.", emoji: "👔", arabic: "ارتجالًا" },
      { word: "impromptu", meaning: "done without planning or preparation", example: "She gave an impromptu speech at her friend's graduation party.", emoji: "🎲", arabic: "مرتجَل" },
      { word: "concede", meaning: "to admit that something is true, often unwillingly", example: "After a long discussion, he conceded that she had a point.", emoji: "🤲", arabic: "يُسلّم بـ / يعترف" },
      { word: "sidestep", meaning: "to avoid dealing with a question or problem", example: "The spokesperson sidestepped the question about the budget.", emoji: "↩️", arabic: "يتهرّب من" },
      { word: "rephrase", meaning: "to say something again using different words", example: "Could you rephrase the question? I'm not sure I understood it.", emoji: "🔄", arabic: "يعيد صياغة" },
      { word: "articulate", meaning: "able to express ideas clearly and effectively", example: "She is an articulate speaker who stays calm under pressure.", emoji: "🗣️", arabic: "قادر على التعبير بوضوح" },
      { word: "quick-witted", meaning: "able to think and respond quickly and cleverly", example: "A quick-witted debater can turn an opponent's argument against them.", emoji: "🦊", arabic: "سريع البديهة" },
      { word: "put someone on the spot", meaning: "to ask someone a difficult question that they must answer immediately", example: "The interviewer put me on the spot by asking about my weaknesses.", emoji: "🎯", arabic: "يُحرج شخصًا بسؤال مفاجئ" },
    ],
    dialogue: [
      { speaker: "Karim", text: "Right, impromptu round. The motion is \"Primary schools should abolish homework.\" Nour, you're proposing; Ahmed, you're opposing. You've got thirty seconds to think." },
      { speaker: "Nour", text: "Thirty seconds? Well, let me put it this way. Children spend seven hours a day at school. What they need in the evening is rest, play and family time, not more worksheets." },
      { speaker: "Ahmed", text: "Sorry to cut in, but isn't homework exactly how parents find out what their children are learning?" },
      { speaker: "Nour", text: "If I could just finish my point: I'm not saying parents shouldn't be involved. What I'm saying is that homework is a poor way of involving them." },
      { speaker: "Ahmed", text: "Fair enough, I'll concede that some homework is pointless. But wouldn't you agree that reading at home builds habits school can't?" },
      { speaker: "Nour", text: "That's a good question. It depends what you mean by homework. If reading for pleasure counts, then I'm happy to keep it." },
      { speaker: "Karim", text: "Nice, that's thinking on your feet. Ahmed, Nour has just redefined the term. How do you respond?" },
      { speaker: "Ahmed", text: "Let me play devil's advocate for a second. If we call everything useful \"not homework\", the motion becomes meaningless." },
      { speaker: "Nour", text: "Are you saying I'm sidestepping the question?" },
      { speaker: "Ahmed", text: "Not at all. I'm saying we need to agree on a definition before we argue." },
      { speaker: "Karim", text: "Good. You both stayed articulate under pressure. Ahmed, next time try not to rush: a short pause sounds more confident than \"erm\"." },
      { speaker: "Ahmed", text: "Noted. It's hard when someone puts you on the spot." },
    ],
    grammar: {
      title: "Managing spontaneous discussion: buying time, interrupting and conceding",
      explanation: "In unscripted debate, speakers rely on fixed phrases that manage the conversation while they think. To buy time: \"That's an interesting question\", \"Let me put it this way\", \"It depends what you mean by…\". To interrupt politely: \"Sorry to cut in, but…\", \"If I could just come in here…\". To hold the floor: \"If I could just finish my point…\", \"Bear with me\". To concede and redirect: \"Fair enough, but…\", \"Granted, although…\". Wh-clefts (\"What I'm saying is…\") clarify, and negative questions (\"Wouldn't you agree that…?\") challenge while sounding polite. A common mistake is bluntness (\"You're wrong\", \"No, listen\"); another is using written connectors such as \"Furthermore\" in casual speech. A short silent pause usually sounds more confident than repeated fillers.",
      examples: [
        { sentence: "That's a fair question. Let me think about how best to put it.", note: "Buying time while signalling that the question deserves a careful answer." },
        { sentence: "Sorry to cut in, but that figure is from 2015, isn't it?", note: "A polite interruption followed by a question tag." },
        { sentence: "If I could just finish my point, I'll come back to that in a moment.", note: "Holding the floor without sounding rude." },
        { sentence: "Granted, the scheme is expensive, but the long-term savings are considerable.", note: "A concession followed by a counterpoint." },
        { sentence: "What I'm suggesting is a trial period, not a permanent change.", note: "A wh-cleft used to clarify and correct a misunderstanding." },
        { sentence: "Wouldn't you agree that public transport needs investment first?", note: "A negative question that invites agreement and challenges politely." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "What is the motion of the debate?", options: ["Schools should have longer days", "Primary schools should abolish homework", "Parents should help with homework", "Reading should be compulsory"], correct: 1 },
      { question: "How does Nour respond when Ahmed interrupts?", options: ["She stops talking completely", "She agrees immediately", "She asks to finish her point", "She changes the topic"], correct: 2 },
      { question: "What does Ahmed concede?", options: ["That some homework is pointless", "That homework should be abolished", "That reading at home is useless", "That parents shouldn't be involved"], correct: 0 },
      { question: "What advice does Karim give Ahmed?", options: ["Speak more loudly", "Use more statistics", "Interrupt more often", "Pause briefly instead of saying \"erm\""], correct: 3 },
    ],
    grammarExercises: [
      { question: "Which is the most polite way to interrupt?", options: ["Stop, you're wrong.", "Sorry to cut in, but could I add something?", "No, listen to me.", "Be quiet for a moment."], correct: 1 },
      { question: "___ I'm saying is that we need more time.", options: ["That", "Which", "What", "It"], correct: 2 },
      { question: "Which phrase helps a speaker buy time?", options: ["That's an interesting question.", "Furthermore,", "You're absolutely wrong.", "In conclusion,"], correct: 0 },
      { question: "___ you agree that the plan needs more funding?", options: ["Don't", "Won't", "Aren't", "Wouldn't"], correct: 3 },
      { question: "Which phrase concedes a point before disagreeing?", options: ["Bear with me.", "Granted, but...", "Let me finish.", "Sorry to cut in."], correct: 1 },
      { question: "Which phrase is used to hold the floor?", options: ["Are you saying that...?", "Fair enough.", "That's a good question.", "If I could just finish my point..."], correct: 3 },
    ],
    examQuestions: [
      { question: "She gave a brilliant ___ speech even though she had no notes.", options: ["impromptu", "conceded", "sidestepped", "rephrased"], correct: 0 },
      { question: "Good debaters can think on their ___.", options: ["toes", "feet", "heads", "hands"], correct: 1 },
      { question: "He tried to ___ the question by talking about something else.", options: ["concede", "cut in", "sidestep", "rephrase"], correct: 2 },
      { question: "I don't really believe it, but let me play devil's ___ to test your argument.", options: ["lawyer", "judge", "defender", "advocate"], correct: 3 },
      { question: "The interviewer ___ me on the spot with a question about my weaknesses.", options: ["put", "made", "set", "held"], correct: 0 },
      { question: "After a long debate, he finally ___ that she was right.", options: ["sidestepped", "conceded", "cut in", "held the floor"], correct: 1 },
      { question: "She is extremely ___; she always expresses her ideas clearly.", options: ["impromptu", "off the cuff", "articulate", "sidestepping"], correct: 2 },
      { question: "Sorry to ___, but we're running out of time.", options: ["hold the floor", "concede", "sidestep", "cut in"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "He answered the journalist's questions ___, without any preparation.", options: ["off the cuff", "on the spot of", "out the cuff", "under the cuff"], correct: 0 },
      { question: "Could you ___ that? I'm not sure I understood.", options: ["concede", "rephrase", "sidestep", "cut in"], correct: 1 },
      { question: "A ___ speaker can respond instantly to difficult questions.", options: ["long-winded", "slow-motion", "quick-witted", "sidestepped"], correct: 2 },
      { question: "The chair let her ___ for ten minutes before anyone else could speak.", options: ["cut in", "concede", "rephrase", "hold the floor"], correct: 3 },
    ],
    reading: {
      title: "The Thirty-Second Rule",
      text: `When Omar Fathy joined the debating society at his university in Alexandria, he had one ambition: never to be called on without warning. He was happy to research a motion for a week, write a careful speech and deliver it from notes. What terrified him was the impromptu round, in which a motion is announced, speakers are given thirty seconds to think, and the discussion begins. On his first attempt, he stood up, said "Well…", and remained silent for what he later calculated was eleven seconds. It felt like a year.

His coach, a former national champion named Farida Lotfy, was unsympathetic in the most useful way. "You froze because you were trying to say something perfect," she told him. "Nobody can do that in thirty seconds. Your job is not to be brilliant immediately. Your job is to keep the conversation alive while your brain catches up." She gave him a small repertoire of phrases to memorise, not as tricks but as scaffolding: "Let me put it this way", "It depends what we mean by…", "That's a fair question, and I'd answer it in two parts". Each, she explained, bought him a few seconds while sounding deliberate rather than desperate.

The second lesson concerned listening. Omar had assumed that thinking on your feet meant producing ideas from nowhere. In fact, Farida showed him, most good spontaneous arguments are built from the opponent's own words. Rather than preparing his next point while others spoke, he learned to listen for a definition he could question, a statistic he could challenge or an assumption he could expose. "Are you saying that every kind of homework is harmful?" is not only a question; it forces the other speaker either to defend an extreme position or to concede ground.

The third lesson was the hardest: conceding gracefully. Like many new debaters, Omar believed that admitting any weakness in his case would be fatal. Farida argued the reverse. An audience, she said, trusts a speaker who can say "Granted, that's a strong point" before explaining why it does not change the overall conclusion. Refusing to concede anything makes a speaker look either dishonest or unable to listen. "Give them the small point," she told him, "so they believe you about the big one."

There were also habits to unlearn. Omar filled every pause with "erm" and "you know", which made him sound uncertain even when he was not. Farida made him practise deliberate silence: a pause of one or two seconds before answering, during which he held eye contact and breathed. To his surprise, audiences interpreted these pauses as confidence. He also stopped using written connectors such as "furthermore" and "moreover" in speech, replacing them with more natural spoken signals: "And here's the thing", "But look at it another way".

Two years later, Omar reached the semi-final of a national competition in an impromptu round on whether cities should ban private cars from their historic centres. He did not win, but the judges praised his "composure under pressure". He laughs at the phrase now. "I wasn't composed," he says. "I was terrified. I'd just learned how to be terrified without anyone noticing." That, he suspects, is all that thinking on your feet has ever been.`,
      questions: [
        { question: "What frightened Omar most about debating?", options: ["Researching motions", "Writing speeches", "Speaking without preparation in impromptu rounds", "Competing against his coach"], correct: 2 },
        { question: "According to Farida, why did Omar freeze?", options: ["He had not studied the topic", "He was trying to say something perfect", "He did not understand the motion", "He was tired"], correct: 1 },
        { question: "What were the memorised phrases meant to do?", options: ["Impress the judges with rare vocabulary", "Replace his arguments", "Confuse his opponents", "Buy time while sounding deliberate"], correct: 3 },
        { question: "What did Omar learn about listening?", options: ["Good spontaneous arguments often build on the opponent's own words", "He should prepare his next point while others speak", "Listening is less important than speaking", "He should take detailed notes"], correct: 0 },
        { question: "Why does Farida recommend conceding small points?", options: ["To finish the debate quickly", "Because judges require it", "To gain the audience's trust for the main argument", "Because Omar's arguments were weak"], correct: 2 },
        { question: "What does \"Give them the small point, so they believe you about the big one\" imply?", options: ["Small points do not matter in debates", "Honesty about minor weaknesses strengthens credibility", "Speakers should never concede", "Audiences only remember big points"], correct: 1 },
        { question: "How did audiences interpret Omar's deliberate pauses?", options: ["As confidence", "As confusion", "As rudeness", "As boredom"], correct: 0 },
        { question: "Why did Omar stop using \"furthermore\" in speech?", options: ["It is grammatically incorrect", "It sounds more natural in writing than in speech", "His opponents used it", "It is too informal"], correct: 1 },
        { question: "What was the motion in the national semi-final?", options: ["Whether homework should be abolished", "Whether universities should be free", "Whether debating should be taught in schools", "Whether cities should ban private cars from historic centres"], correct: 3 },
        { question: "What does Omar's final comment suggest about thinking on your feet?", options: ["It is a natural talent that few people have", "It is largely about managing nerves through learned techniques", "It requires no preparation at all", "It is impossible to learn"], correct: 1 },
      ],
    },
    listening: {
      transcript: "Good evening, and welcome to tonight's open discussion at the Alexandria Youth Centre. Tonight's question is: 'Should university students be required to do community service?' We have three panellists, and each will speak for two minutes. After that, the floor is open. A few ground rules: please raise your hand if you'd like to come in, keep your questions short, and if you disagree, challenge the idea, not the person. I'll step in if anyone holds the floor for too long. Right, let's start with Salma.",
      questions: [
        { question: "Where is the discussion taking place?", options: ["In a university lecture hall", "At the Alexandria Youth Centre", "In a radio studio", "At a school in Cairo"], correct: 1 },
        { question: "What is the question for discussion?", options: ["Should students pay university fees?", "Should debate be taught in schools?", "Should students be required to do community service?", "Should young people volunteer abroad?"], correct: 2 },
        { question: "How long will each panellist speak at first?", options: ["Two minutes", "Five minutes", "One minute", "Ten minutes"], correct: 0 },
        { question: "What should people do if they disagree?", options: ["Leave the room", "Interrupt immediately", "Write to the moderator", "Challenge the idea, not the person"], correct: 3 },
        { question: "When will the moderator step in?", options: ["When someone raises a hand", "When someone holds the floor for too long", "At the end of the evening", "When the panellists agree"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "Is the ability to think on your feet more important than careful preparation?", modelAnswer: "Both matter, and they support each other. Careful preparation gives you material and confidence, while spontaneity lets you respond to what actually happens in the conversation.", emoji: "⚡" },
      { question: "How do Egyptian and English conventions for interrupting differ?", modelAnswer: "In many Egyptian conversations, overlapping speech shows engagement rather than rudeness. In formal English discussions, however, people usually signal an interruption politely, so it helps to learn phrases like \"Sorry to cut in\".", emoji: "🗣️" },
      { question: "What techniques help you stay calm when you are put on the spot?", modelAnswer: "I take a short breath and rephrase the question, which gives me a few seconds to think. Then I start with the part I am most sure about, and the rest usually follows.", emoji: "😌" },
    ],
    writingPrompt: "Write a 300-word reflective essay about a time you had to respond to an unexpected question or challenge in public, for example at school, at work or in an interview. Analyse what you did well, what you would change, and which discussion strategies from this lesson would have helped.",
    speakingPrompt: "Take part in an impromptu debate: your teacher gives you a motion and thirty seconds to prepare. Speak for two minutes, then respond to a challenge from a partner, using at least one phrase each for buying time, conceding a point and holding the floor.",
  },

  "c2-20": {
    levelId: "c2",
    levelLabel: "C2 Proficiency",
    lessonNumber: 20,
    title: "Review: Mastery",
    description: "Review and combine the key skills of the C2 level, including nuance, register, rhetoric, collocation, formal expression and cohesion, to communicate with precision and control.",
    vocabulary: [
      { word: "nuance", meaning: "a very small difference in meaning, feeling or tone", example: "Translators must capture every nuance of the original text.", emoji: "🎨", arabic: "فرق دقيق في المعنى" },
      { word: "finesse", meaning: "great skill and delicacy in handling something", example: "She handled the difficult negotiation with remarkable finesse.", emoji: "🪡", arabic: "براعة ورهافة" },
      { word: "versatile", meaning: "able to adapt to many different situations or uses", example: "A versatile writer can move easily between academic and journalistic styles.", emoji: "🔧", arabic: "متعدد المهارات / مرن" },
      { word: "meticulous", meaning: "very careful and attentive to every detail", example: "His meticulous research included checking every date twice.", emoji: "🔎", arabic: "دقيق للغاية / متأنٍّ" },
      { word: "command", meaning: "excellent knowledge and ability to use something, especially a language", example: "After years abroad, she has an impressive command of English.", emoji: "👑", arabic: "إتقان / تمكّن" },
      { word: "subtlety", meaning: "the quality of being delicate, indirect or hard to notice", example: "The subtlety of his humour was lost on some of the audience.", emoji: "🌫️", arabic: "دقّة / رهافة" },
      { word: "polished", meaning: "skilful, refined and free of mistakes", example: "Her final presentation was polished and confident.", emoji: "✨", arabic: "مصقول / متقن" },
      { word: "intuitive", meaning: "based on feeling and instinct rather than conscious reasoning", example: "Advanced learners develop an intuitive sense of what sounds natural.", emoji: "🧭", arabic: "حدسي / بديهي" },
      { word: "refine", meaning: "to improve something by making small changes", example: "Each draft helped him refine his argument further.", emoji: "🛠️", arabic: "يصقل / يحسّن" },
      { word: "lifelong learner", meaning: "a person who keeps learning throughout their life", example: "My grandfather was a lifelong learner who started Italian at seventy.", emoji: "📚", arabic: "متعلّم مدى الحياة" },
      { word: "register", meaning: "the level of formality of language chosen for a situation", example: "Using slang in a formal report is a problem of register.", emoji: "🎚️", arabic: "مستوى الخطاب / المستوى اللغوي" },
      { word: "deliberate", meaning: "done on purpose, after careful thought", example: "Her choice of a formal tone was deliberate, not accidental.", emoji: "🎯", arabic: "متعمَّد / مقصود" },
    ],
    dialogue: [
      { speaker: "Laila", text: "Youssef, congratulations: you've reached the end of the C2 course. How does it feel?" },
      { speaker: "Youssef", text: "Strange. I thought \"mastery\" would mean knowing everything. Instead, I notice my mistakes more than ever." },
      { speaker: "Laila", text: "That's actually a sign of progress. At this level, what matters is not knowing more rules but making deliberate choices." },
      { speaker: "Youssef", text: "Like choosing between \"slim\" and \"skinny\" depending on the connotation?" },
      { speaker: "Laila", text: "Exactly. Or knowing when to write \"in light of the findings\" and when simply to say \"because of the results\"." },
      { speaker: "Youssef", text: "Register shifting was the hardest for me. I kept sounding like a legal document in messages to friends." },
      { speaker: "Laila", text: "You've refined that a lot. Your last essay was polished but still natural. Not bad at all, as the British would say." },
      { speaker: "Youssef", text: "That's litotes, isn't it? \"Not bad at all\" meaning \"very good\"." },
      { speaker: "Laila", text: "Well spotted. What I'd like you to work on next is cohesion in longer texts. Your conclusions sometimes drift away from your introductions." },
      { speaker: "Youssef", text: "Fair enough. Had I known how much reading C2 required, I'd have started years earlier." },
      { speaker: "Laila", text: "Nice inversion! Seriously, though, keep reading widely. Command of a language is never finished; you just become a more meticulous, versatile user of it." },
      { speaker: "Youssef", text: "So a lifelong learner, then. I can live with that." },
    ],
    grammar: {
      title: "C2 review: precision, flexibility and control",
      explanation: "C2 mastery means choosing among accurate options for a precise effect. Review the main tools of this level: tense and aspect for nuance (\"I was hoping you could help\" softens a request); fronting and inversion for emphasis (\"Had I known…\", \"Rarely does…\"); ellipsis and substitution to avoid repetition; connotation and register to suit audience and purpose; advanced modality to express exact degrees of certainty (\"She can't have known\"); understatement and litotes for irony; rhetorical patterns such as the tricolon; natural collocation; formal multi-word expressions; and cohesive devices across long texts. At this level the most frequent problem is not inaccuracy but inconsistency: mixing registers, overusing devices or choosing a word with the wrong connotation.",
      examples: [
        { sentence: "Had we left earlier, we would have caught the ferry.", note: "Inverted third conditional for a formal effect." },
        { sentence: "I was wondering whether you might be free on Thursday.", note: "Past continuous used for politeness and distance, not for past time." },
        { sentence: "She said she would finish the report, and she has.", note: "Ellipsis: \"finished it\" is understood." },
        { sentence: "The results were not entirely unexpected.", note: "Litotes: implies the results were fairly predictable." },
        { sentence: "He must have misread the instructions; there's no other explanation.", note: "Advanced modality expressing strong deduction about the past." },
        { sentence: "In light of the feedback, the proposal has been substantially revised.", note: "A formal multi-word expression and a passive suited to a report." },
      ],
    },
    vocabExercises: [],
    conversationExercises: [
      { question: "How does Youssef feel at the end of the course?", options: ["Bored", "Surprised that he notices his mistakes more", "Certain that he knows everything", "Disappointed with his teacher"], correct: 1 },
      { question: "According to Laila, what matters most at C2 level?", options: ["Learning more grammar rules", "Speaking quickly", "Making deliberate choices", "Memorising idioms"], correct: 2 },
      { question: "What does Laila mean by \"Not bad at all\"?", options: ["Very good", "Acceptable but weak", "Quite bad", "Average"], correct: 0 },
      { question: "What does Laila want Youssef to work on next?", options: ["Pronunciation", "Vocabulary for emails", "Spelling", "Cohesion in longer texts"], correct: 3 },
    ],
    grammarExercises: [
      { question: "___ I known about the traffic, I would have taken the tram.", options: ["If", "Had", "Should", "Were"], correct: 1 },
      { question: "Never ___ such a beautiful sunset over the Corniche.", options: ["I have seen", "I saw", "did I saw", "have I seen"], correct: 3 },
      { question: "Which sentence uses ellipsis correctly to avoid repetition?", options: ["She promised to call, but she didn't.", "She promised to call, but she didn't it.", "She promised to call, but she not.", "She promised to call, but she didn't to."], correct: 0 },
      { question: "\"The film was not without its flaws\" suggests that the film ___.", options: ["was perfect", "had some weaknesses", "had no flaws", "was terrible"], correct: 1 },
      { question: "He ___ have taken the keys; he wasn't even at home.", options: ["must", "should", "can't", "might"], correct: 2 },
      { question: "Which word has the most positive connotation?", options: ["stubborn", "pig-headed", "obstinate", "determined"], correct: 3 },
    ],
    examQuestions: [
      { question: "There is a subtle ___ of meaning between \"assertive\" and \"aggressive\".", options: ["nuance", "finesse", "command", "register"], correct: 0 },
      { question: "She handled the difficult negotiation with great ___.", options: ["versatile", "meticulous", "finesse", "polished"], correct: 2 },
      { question: "A ___ writer can switch easily between academic and journalistic styles.", options: ["meticulous", "versatile", "deliberate", "intuitive"], correct: 1 },
      { question: "Rarely ___ such a well-argued essay.", options: ["I have read", "I read", "have I read", "did I read it"], correct: 2 },
      { question: "Mixing slang into a formal report is a problem of ___.", options: ["register", "nuance", "cohesion", "collocation"], correct: 0 },
      { question: "The report was ___ researched; every figure had been checked twice.", options: ["intuitively", "versatilely", "deliberate", "meticulously"], correct: 3 },
      { question: "Which sentence contains a natural collocation?", options: ["We made a research.", "She drew a conclusion from the data.", "There was strong traffic.", "He did a decision."], correct: 1 },
      { question: "\"We came, we listened, we learned\" is an example of a(n) ___.", options: ["litotes", "euphemism", "ellipsis", "tricolon"], correct: 3 },
    ],
    homeworkQuestions: [
      { question: "After years of practice, she has an impressive ___ of English.", options: ["command", "finesse", "nuance", "register"], correct: 0 },
      { question: "Each draft helped him ___ his argument further.", options: ["deliberate", "refine", "versatile", "nuance"], correct: 1 },
      { question: "Her choice of a formal tone was ___, not accidental.", options: ["intuitive", "polished", "deliberate", "versatile"], correct: 2 },
      { question: "She sees herself as a ___ who will never stop studying.", options: ["meticulous", "nuance", "finesse", "lifelong learner"], correct: 3 },
    ],
    reading: {
      title: "What Comes After Fluency?",
      text: `Ask Mariam Hegazy what it means to master a language and she will not, at first, give you an answer. Instead, she will tell you about the worst moment of her career. It was not, as you might expect, a technical term she failed to recognise or a speaker whose accent defeated her. It was a single adjective. Interpreting at a conference in Cairo on water management, she rendered a delegate's description of a proposal as "ambitious". The delegate had meant it, she realised too late, as a polite way of saying "unrealistic". Her version was accurate. It was also, in every way that mattered, wrong.

Mariam has interpreted between Arabic and English for nearly twenty years, and she believes that moments like this define the difference between fluency and mastery. Fluency, in her view, is the ability to say what you mean without hesitation. Mastery is the ability to hear what others mean, including what they choose not to say, and to reproduce it with the same degree of precision, warmth or reserve. "A fluent speaker knows the words," she says. "A master knows which of the available words a particular person, in a particular room, would actually choose."

This is why, at the highest level, language learning stops being about rules and becomes a matter of judgement. Grammar, of course, still matters. But the questions an advanced user faces are rarely "Is this correct?" and far more often "Is this right here?" Should a disappointing result be described as "not entirely satisfactory" or as "a failure"? Does a request sound more appropriate as "I was wondering whether you might…" or as "Please send…"? Would a tricolon make this conclusion memorable, or merely theatrical? None of these questions has an answer in a grammar book. All of them have answers in context.

Not that context can be learned quickly. Mariam attributes her own development less to formal study than to decades of what she calls "attentive reading": novels, newspapers, legal documents, speeches, advertisements and, not least, transcripts of her own past work. Only by noticing how real writers handled real situations, she argues, did she gradually build an intuitive sense of connotation, register and rhythm. "You cannot memorise nuance," she says. "You can only collect examples of it until your instinct takes over."

She is also wary of the word mastery itself, which suggests a finished state. Languages shift constantly; expressions acquire new associations, new technologies produce new vocabulary, and the register appropriate to an email changes from one decade to the next. A speaker who stops paying attention, however advanced, will slowly begin to sound dated. Hence her preference for a more modest description of her own ability: "very well informed, and still curious".

For learners approaching the end of a formal course, her advice is characteristically understated. Read widely, and read actively, asking why a writer made each choice. Listen to how people soften, emphasise and imply. Write for different audiences and notice how your sentences change. And when you make a mistake like her "ambitious", do not be too hard on yourself. It is not, after all, the worst way to learn. Rarely, in her experience, does any lesson last as long as one learned in public, in front of a room full of delegates, with no chance to take the word back.`,
      questions: [
        { question: "What was Mariam's \"worst moment\"?", options: ["She did not recognise a technical term", "She translated \"ambitious\" literally when it meant \"unrealistic\"", "She could not understand an accent", "She arrived late at a conference"], correct: 1 },
        { question: "Why does the writer say her translation was \"accurate\" but \"wrong\"?", options: ["It contained a grammar mistake", "It was too long", "It was in the wrong language", "It matched the word but not the speaker's intended meaning"], correct: 3 },
        { question: "How does Mariam define mastery?", options: ["Speaking without hesitation", "Knowing many rare words", "Hearing what others mean, including what is unsaid, and reproducing it precisely", "Passing advanced exams"], correct: 2 },
        { question: "According to paragraph 3, which question do advanced users face most often?", options: ["\"Is this right here?\"", "\"Is this correct?\"", "\"How do I spell this?\"", "\"Which tense is this?\""], correct: 0 },
        { question: "What does Mariam mainly credit for her development?", options: ["Formal grammar classes", "Living abroad", "Decades of attentive reading", "Translation software"], correct: 2 },
        { question: "What does \"You cannot memorise nuance\" imply?", options: ["Nuance is unimportant", "Nuance develops through exposure to many examples", "Only native speakers understand nuance", "Nuance can be found in dictionaries"], correct: 1 },
        { question: "Why is Mariam wary of the word \"mastery\"?", options: ["It suggests a finished state, but languages keep changing", "It sounds too informal", "It is difficult to translate", "Her colleagues dislike it"], correct: 0 },
        { question: "How does Mariam describe her own ability?", options: ["Perfect", "Native-like", "Average but improving", "Very well informed, and still curious"], correct: 3 },
        { question: "The sentence \"It is not, after all, the worst way to learn\" is an example of ___.", options: ["understatement", "exaggeration", "a rhetorical question", "a tricolon"], correct: 0 },
        { question: "What is the main message of the article?", options: ["Interpreting is a stressful job", "Mastery is an ongoing process of judgement and attentive learning", "Grammar rules are useless at advanced levels", "Mistakes should always be avoided"], correct: 1 },
      ],
    },
    listening: {
      transcript: "Good afternoon, everyone, and congratulations on completing the C2 Proficiency course at The English Club. Your final assessment has three parts: a 1,000-word portfolio essay, a fifteen-minute spoken interview and a timed summary task. The portfolio is due on the third of next month. Interviews will take place the following week, and you'll receive your time slot by email. Certificates will be presented at a small ceremony on the rooftop of our Corniche branch, weather permitting. And please remember: this isn't the end of learning; it's the start of using English on your own terms.",
      questions: [
        { question: "How many parts does the final assessment have?", options: ["Two", "Three", "Four", "Five"], correct: 1 },
        { question: "How long is the portfolio essay?", options: ["500 words", "750 words", "1,000 words", "1,500 words"], correct: 2 },
        { question: "How will students receive their interview time slots?", options: ["By phone", "On the notice board", "From their teacher in class", "By email"], correct: 3 },
        { question: "Where will the certificate ceremony take place?", options: ["On the rooftop of the Corniche branch", "In a hotel in Cairo", "In the main classroom", "At a university hall"], correct: 0 },
        { question: "What does \"weather permitting\" mean?", options: ["The ceremony will be outdoors whatever the weather", "The ceremony depends on good weather", "The ceremony is only held in winter", "Students must bring umbrellas"], correct: 1 },
      ],
    },
    discussionQuestions: [
      { question: "What is the difference between fluency and mastery in a language?", modelAnswer: "Fluency is the ability to express yourself smoothly, while mastery includes judging what is appropriate for each audience and context. A fluent speaker may be grammatically correct but still choose a word with the wrong connotation.", emoji: "🎓" },
      { question: "Which C2 skill from this course will be most useful in your career?", modelAnswer: "For me, formal proposal writing will be the most useful, because my job involves applying for funding. Knowing how to present findings objectively and make clear recommendations could make a real difference.", emoji: "💼" },
      { question: "How will you continue improving your English after this course?", modelAnswer: "I plan to read one long article in English every day and note interesting collocations and allusions. I also want to join a discussion group so that I keep practising spontaneous speaking.", emoji: "📚" },
    ],
    writingPrompt: "Write a formal essay of 400–450 words on the topic: 'Mastering a foreign language is less about knowledge than about judgement.' Discuss both sides, use a range of C2 structures (inversion, advanced modality, formal expressions and cohesive signposting) and reach a clear, well-supported conclusion.",
    speakingPrompt: "Deliver a five-minute speech to new students at The English Club about what learning English to C2 level has taught you. Use at least one tricolon, one example of understatement, a clear structure with signposts and an allusion your audience will recognise.",
  },
};

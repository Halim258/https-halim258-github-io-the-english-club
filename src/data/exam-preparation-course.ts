import type { LessonData, MCQItem } from "./lessons";
import examImage from "@/assets/courses/exam-prep.jpg";

export type ExamSkill = "Reading" | "Listening" | "Writing" | "Speaking" | "Exam Overview & Strategy";
export interface ExamPrepUnit {
  week: number;
  skill: ExamSkill;
  exam: "IELTS" | "TOEFL" | "Both";
  title: string;
  teach: string;
  text: string;
  questions: MCQItem[];
  task: string;
  model: string;
  criteria: string[];
}
export const EXAM_PREP_DURATION = "6 weeks · 1½ months";
export const examPrepWeeks = [
  { week: 1, title: "Diagnostic & foundations", goal: "Set targets and establish reading, listening, writing and speaking habits." },
  { week: 2, title: "Reading & listening accuracy", goal: "Work with evidence, corrections, practical texts, maps and current TOEFL tasks." },
  { week: 3, title: "Writing across both exams", goal: "Produce IELTS reports and essays, TOEFL emails, sentences and discussions." },
  { week: 4, title: "Speaking & teacher feedback", goal: "Rehearse IELTS Parts 1–3 and TOEFL repetition and interview responses." },
  { week: 5, title: "Timed sections & strategy", goal: "Apply academic reading, lecture listening and writing skills under time pressure." },
  { week: 6, title: "Mock practice & readiness", goal: "Complete mini-mocks, official sample rehearsals and a teacher-reviewed portfolio." },
];
export const examPrepSources = [
  { name: "IELTS formats & official samples", url: "https://ielts.org/take-a-test/preparation-resources/sample-test-questions" },
  { name: "TOEFL current format & preparation", url: "https://www.ets.org/toefl/test-takers/ibt/about/content.html" },
];
// Original teaching drills: never presented as official exam papers or scaled-score predictions.
export const examPrepUnits: ExamPrepUnit[] = [
  {
    "week": 1,
    "skill": "Exam Overview & Strategy",
    "exam": "Both",
    "title": "IELTS & TOEFL — diagnostic and target setting",
    "teach": "IELTS reports bands 0–9; TOEFL iBT tests taken from 21 January 2026 report 1–6 in half-band steps, with a comparable overall 0–120 score during the transition. Neither exam has a universal pass mark: check the receiving institution’s overall AND section requirements. This course prepares IELTS Academic, includes General Training differences, and uses the updated TOEFL tasks. A short practice score is not an official band prediction.",
    "text": "Mariam wants to apply to two universities. University A accepts IELTS Academic with an overall band of 6.5, but requires at least 6.0 in every skill. University B accepts TOEFL and lists its current section requirements on its admissions page. Mariam’s practice IELTS profile is Listening 7.0, Reading 7.0, Writing 5.5 and Speaking 6.5. Her mean is 6.75, which rounds to overall band 7.0, but the writing result falls below University A’s minimum.\n\nShe has six weeks to prepare. Instead of repeating her strongest skill every day, she allocates extra time to writing, keeps two reading and listening sessions each week, and records speaking responses. Her teacher reviews one essay and one recording weekly. She records the reason for each mistake, not just the answer. Before booking a test, she checks which test version each university accepts and how long its score remains acceptable.",
    "questions": [
      {
        "question": "Why is Mariam not yet meeting University A’s requirement?",
        "options": [
          "Her writing is below the section minimum.",
          "Her overall average is below 6.5.",
          "Her speaking is below 6.0.",
          "She must take General Training."
        ],
        "correct": 0
      },
      {
        "question": "What should determine a target score?",
        "options": [
          "The number of course lessons",
          "The receiving institution’s requirements",
          "A universal 60% pass mark",
          "The score of another student"
        ],
        "correct": 1
      },
      {
        "question": "What does Mariam ask her teacher to review?",
        "options": [
          "Only vocabulary lists",
          "One essay and one recording weekly",
          "Only reading speed",
          "Her university fees"
        ],
        "correct": 1
      },
      {
        "question": "What is NOT established by this short diagnostic?",
        "options": [
          "A weak skill",
          "A study priority",
          "An official IELTS or TOEFL score",
          "A practice habit"
        ],
        "correct": 2
      }
    ],
    "task": "Baseline portfolio: read this passage in 5 minutes and answer the questions. Write 150 words explaining your target institution, accepted exam and weakest skill. Give a 60-second spoken summary. Complete an official sample reading and listening section before setting your baseline.",
    "model": "My target is IELTS Academic 6.5 with no skill below 6.0. Writing needs the most attention. I will submit one timed Task 2 essay each week, review corrections, and keep my reading and listening practice regular. This is a study target, not a guaranteed result.",
    "criteria": [
      "Verify accepted test and section minimums",
      "Record a baseline in all four skills",
      "Choose measurable weekly priorities"
    ]
  },
  {
    "week": 1,
    "skill": "Reading",
    "exam": "IELTS",
    "title": "IELTS Reading — evidence and True / False / Not Given",
    "teach": "IELTS Reading has 40 questions in 60 minutes with no extra answer-transfer time. TRUE agrees with the text; FALSE contradicts it; NOT GIVEN cannot be decided from the text. For Yes/No/Not Given, compare the writer’s views instead of factual statements. Never use outside knowledge.",
    "text": "In 2022, Northbridge Library extended its weekday closing time from six to eight in the evening. The change followed a survey in which working residents asked for later access. The library kept its weekend hours unchanged. A small grant paid for additional staff during the first six months.\n\nAfter one year, evening visits were 30 percent higher than before the change. However, the total number of books borrowed remained almost the same. Staff suggested that many visitors were using computers or studying rather than borrowing books. The report did not compare the ages of evening visitors with those of daytime visitors. It recommended keeping the longer hours and collecting more information before changing the weekend timetable.",
    "questions": [
      {
        "question": "The library began closing at 8 p.m. on weekdays in 2022.",
        "options": [
          "True",
          "False",
          "Not Given"
        ],
        "correct": 0
      },
      {
        "question": "Weekend opening hours were extended at the same time.",
        "options": [
          "True",
          "False",
          "Not Given"
        ],
        "correct": 1
      },
      {
        "question": "Most evening visitors were university students.",
        "options": [
          "True",
          "False",
          "Not Given"
        ],
        "correct": 2
      },
      {
        "question": "The number of evening visits increased after the change.",
        "options": [
          "True",
          "False",
          "Not Given"
        ],
        "correct": 0
      }
    ],
    "task": "In 8 minutes, answer each statement using only the passage. Write the exact evidence for TRUE and FALSE answers; explain what information is missing for NOT GIVEN. Then turn one factual statement into a writer’s-opinion statement.",
    "model": "Weekend hours: FALSE. The text says the library kept its weekend hours unchanged. Visitor age: NOT GIVEN. No age comparison is supplied, so it is not possible to identify most visitors as university students.",
    "criteria": [
      "Distinguish contradiction from missing evidence",
      "Check dates, quantities and qualifiers",
      "Use evidence rather than personal knowledge"
    ]
  },
  {
    "week": 1,
    "skill": "Listening",
    "exam": "IELTS",
    "title": "IELTS Listening — bookings, spelling and corrections",
    "teach": "IELTS Listening contains four parts and 40 questions. Read the word limit before each answer. A speaker may correct a date, number or location; the final confirmed detail is usually the answer. Paper tests include 10 minutes for answer transfer; computer delivery has different checking arrangements. Use synthetic audio here as a drill, then practise official recordings and varied accents.",
    "text": "Receptionist: Good morning, Greenfield Sports Centre. How can I help?\nCaller: I’d like to book the beginner swimming course for my daughter.\nReceptionist: Certainly. Can I take her surname?\nCaller: Haines. That’s H-A-I-N-E-S.\nReceptionist: The Tuesday course starts at five thirty.\nCaller: I thought it was five fifteen.\nReceptionist: That was the old time. It is five thirty now. The first class is on the twelfth of June, not the tenth as shown on the old leaflet.\nCaller: How much is the course?\nReceptionist: Sixty pounds for six sessions. Bring a towel; swimming caps are provided. Please arrive at reception ten minutes early.\nCaller: Lovely. I’ll book it.",
    "questions": [
      {
        "question": "What is the correctly spelled surname?",
        "options": [
          "Haynes",
          "Haines",
          "Hanis",
          "Hains"
        ],
        "correct": 1
      },
      {
        "question": "What is the confirmed starting time?",
        "options": [
          "5:15",
          "5:00",
          "5:30",
          "6:30"
        ],
        "correct": 2
      },
      {
        "question": "On which date is the first class?",
        "options": [
          "10 June",
          "12 June",
          "20 June",
          "2 June"
        ],
        "correct": 1
      },
      {
        "question": "What must the learner bring?",
        "options": [
          "A swimming cap",
          "A payment leaflet",
          "A towel",
          "Six tickets"
        ],
        "correct": 2
      }
    ],
    "task": "Listen once without the transcript. Complete these notes with NO MORE THAN TWO WORDS AND/OR A NUMBER: Surname; start time; first-class date; equipment to bring. Replay and identify each correction before checking the answers.",
    "model": "Haines; 5:30; 12 June; a towel. The old leaflet and the caller’s initial suggestion are distractors. Write the corrected details, not the first number you hear. A common error is writing 10 June from the outdated leaflet. Replay the correction and check that the final answer stays within the word limit.",
    "criteria": [
      "Respect the stated word limit",
      "Recognize corrected details",
      "Check spelling and numbers"
    ]
  },
  {
    "week": 1,
    "skill": "Writing",
    "exam": "TOEFL",
    "title": "TOEFL 2026 Writing — Build a Sentence",
    "teach": "The updated TOEFL Writing section includes Build a Sentence, Write an Email and Write for an Academic Discussion. Sentence building tests word order and grammatical connections, not memorized essay templates. Preserve auxiliary verbs, relative clauses and punctuation. Practise without rearranging words into a different meaning.",
    "text": "The research office is arranging a student workshop. An assistant asks when the session will begin. The coordinator replies that it will start after the laboratory tour. Students who registered online will receive a confirmation email. The office needs to know whether participants require step-free access. It asks students to reply by Friday so that suitable rooms can be reserved.\n\nCompare a direct question, “When does the workshop begin?”, with an embedded question, “Could you tell me when the workshop begins?” The embedded question uses statement order. Similarly, “Do you need access?” becomes “Please tell us whether you need access.” Keeping this structure clear makes campus requests both accurate and polite.",
    "questions": [
      {
        "question": "Arrange: tell me / when / begins / the workshop / could you",
        "options": [
          "Could you tell me when the workshop begins?",
          "Could you tell me when does the workshop begin?",
          "When the workshop could you tell me begins?",
          "Could you when begins tell me the workshop?"
        ],
        "correct": 0
      },
      {
        "question": "Arrange: who registered online / students / an email / will receive",
        "options": [
          "Students an email who registered online will receive.",
          "Students who registered online will receive an email.",
          "Who registered online students receive will an email.",
          "Students will an email receive who registered online."
        ],
        "correct": 1
      },
      {
        "question": "Complete: Please tell us whether you ___ access.",
        "options": [
          "do need",
          "are need",
          "need",
          "needs"
        ],
        "correct": 2
      },
      {
        "question": "When should students reply?",
        "options": [
          "After the workshop",
          "By Friday",
          "Only after the laboratory tour",
          "Next month"
        ],
        "correct": 1
      }
    ],
    "task": "Rebuild these sentences without adding words: 1) could you / explain / why / was changed / the room; 2) the report / that / submitted / she / was incomplete; 3) whether / please confirm / you / can attend. Then write two accurate embedded questions for the research office.",
    "model": "Could you explain why the room was changed? The report that she submitted was incomplete. Please confirm whether you can attend. Embedded questions keep the subject before the verb.",
    "criteria": [
      "Preserve meaning and all supplied words",
      "Use correct embedded-question order",
      "Check clause boundaries and punctuation"
    ]
  },
  {
    "week": 1,
    "skill": "Speaking",
    "exam": "IELTS",
    "title": "IELTS Speaking Part 1 — natural extended answers",
    "teach": "Part 1 lasts about 4–5 minutes and covers familiar subjects such as study, work, home and interests. Answer directly, add a reason and a concrete detail. IELTS assesses fluency/coherence, vocabulary, grammar and pronunciation equally. A particular accent is not required; clarity matters.",
    "text": "Examiner: Do you work or study?\nCandidate: I’m studying engineering at a local university. I chose it because I enjoy solving practical problems, especially problems connected with energy use.\nExaminer: What do you like about your neighbourhood?\nCandidate: The best thing is the small public garden near my home. I often go there after class, and it gives me a quiet place to relax.\nExaminer: Do you prefer studying alone or with other people?\nCandidate: Usually alone when I’m reading something new, because I can set my own pace. Before an exam, though, I find a small study group useful because we can explain difficult ideas to each other.\nExaminer: Has that preference changed?\nCandidate: Yes. At school I relied on my friends more, but now I’m more comfortable starting independently.",
    "questions": [
      {
        "question": "How does the candidate develop the engineering answer?",
        "options": [
          "With a reason and a specific interest",
          "By listing unrelated subjects",
          "By asking the examiner a question",
          "With a memorized historical speech"
        ],
        "correct": 0
      },
      {
        "question": "Why does the candidate usually study alone?",
        "options": [
          "To avoid all discussion",
          "To set their own pace",
          "Because groups are forbidden",
          "Because reading is easy"
        ],
        "correct": 1
      },
      {
        "question": "What makes the answers coherent?",
        "options": [
          "Very rare words in every sentence",
          "Direct answers followed by related details",
          "One-word responses",
          "Changing the topic frequently"
        ],
        "correct": 1
      },
      {
        "question": "Which pronunciation goal is appropriate?",
        "options": [
          "Copy one national accent perfectly",
          "Speak as fast as possible",
          "Make the meaning easy to understand",
          "Never pause"
        ],
        "correct": 2
      }
    ],
    "task": "Record answers of 20–30 seconds each: What do you study or do for work? What do you like about your area? Do you enjoy reading? Has your free time changed recently? Use a reason and an example, then repeat one answer without memorizing it.",
    "model": "I enjoy reading non-fiction because I like understanding how things work. Recently I read a short book about renewable energy, which connected well with my university course. The answer gives a preference, a reason and a recent example. Add one detail about what you learned, but avoid an unrelated long summary of the book.",
    "criteria": [
      "Answer the actual question",
      "Develop with relevant reasons and examples",
      "Use clear pronunciation and varied accurate sentences"
    ]
  },
  {
    "week": 2,
    "skill": "Reading",
    "exam": "IELTS",
    "title": "IELTS Reading — headings, matching and completion",
    "teach": "A heading describes a paragraph’s main idea, not an attractive detail. Matching information may require the same paragraph more than once if instructions permit it. Completion tasks require words from the passage and a strict word limit. IELTS also uses matching features/endings, short answers and diagram labels.",
    "text": "A. Urban gardens do more than produce food. On previously empty plots, neighbours work together and share tools. Several residents describe meeting people they had lived beside for years but never spoken to. The strongest benefit in these accounts is social connection.\n\nB. Water remains a practical difficulty. One community installed covered tanks to collect rain from a nearby roof. Volunteers inspect the tanks regularly and schedule watering for early morning to reduce evaporation. This approach has reduced dependence on tap water.\n\nC. Not every plot is suitable for growing vegetables. Former industrial land may contain contaminated soil. Before planting edible crops, organisers should arrange soil testing. Where contamination is found, raised beds filled with clean soil offer one possible solution.",
    "questions": [
      {
        "question": "Which heading best fits paragraph A?",
        "options": [
          "Growing the largest vegetables",
          "Gardens as places for social connection",
          "How to store rainwater",
          "Testing industrial soil"
        ],
        "correct": 1
      },
      {
        "question": "Which paragraph describes a health-related precaution?",
        "options": [
          "A",
          "B",
          "C"
        ],
        "correct": 2
      },
      {
        "question": "Complete with ONE WORD: Early watering reduces ___.",
        "options": [
          "contamination",
          "evaporation",
          "volunteers",
          "roofs"
        ],
        "correct": 1
      },
      {
        "question": "Which paragraph describes collecting a natural resource?",
        "options": [
          "A",
          "B",
          "C"
        ],
        "correct": 1
      }
    ],
    "task": "In 10 minutes, match headings to all three paragraphs. Complete: Volunteers inspect the ___ regularly (ONE WORD). Write one matching-features question using “volunteers” and “organisers”, then answer it from the passage.",
    "model": "A: social connection. B: reducing water use. C: soil safety. Completion: tanks. A heading must cover the whole paragraph rather than repeat one striking word. For paragraph C, the soil-testing precaution is the main issue. Raised beds are a supporting solution, not a description of the entire paragraph.",
    "criteria": [
      "Separate main ideas from supporting details",
      "Track paragraph locations",
      "Copy completion answers within the word limit"
    ]
  },
  {
    "week": 2,
    "skill": "Reading",
    "exam": "TOEFL",
    "title": "TOEFL 2026 Reading — Complete the Words and daily-life texts",
    "teach": "TOEFL 2026 Reading includes Complete the Words, Read in Daily Life and Read an Academic Passage. In word completion, use both grammar and meaning to restore missing letters. Daily-life tasks may use notices, emails and short practical texts. Reading and Listening are adaptive; this lesson is fixed practice, not an adaptive replica.",
    "text": "NOTICE: The East Campus Library will close at 4 p.m. this Friday for electrical maintenance. The West Campus Library will remain open until 9 p.m. Books due on Friday may be returned on Monday without a late fee. Online resources will remain available throughout the closure. Group rooms at West Campus must be booked in advance.\n\nEMAIL: Hello Noor, our study group has moved to West Campus because the east building is closing early. I have reserved Room 3 from 5 to 6 p.m. Please bring your notes, but don’t worry about returning your library book that evening: the notice extends the deadline. If you arrive before five, wait in the main reading area. Best, Sam.",
    "questions": [
      {
        "question": "Restore: electrical maint____ce",
        "options": [
          "maintenance",
          "maintainance",
          "maintenence",
          "maintanence"
        ],
        "correct": 0
      },
      {
        "question": "Why has the group moved?",
        "options": [
          "Room 3 is larger",
          "The east library closes early",
          "Online resources are unavailable",
          "Books must be returned Friday"
        ],
        "correct": 1
      },
      {
        "question": "When can a Friday-due book be returned without a fee?",
        "options": [
          "Saturday only",
          "Sunday only",
          "Monday",
          "The following Friday"
        ],
        "correct": 2
      },
      {
        "question": "What should Noor do before 5 p.m.?",
        "options": [
          "Enter reserved Room 3 immediately",
          "Wait in the main reading area",
          "Return every book",
          "Go to East Campus"
        ],
        "correct": 1
      }
    ],
    "task": "Complete the missing letters: res___ces; ava___ble; elect___al; res___ed. In 6 minutes, identify the notice’s exception, the email’s purpose and the action required from Noor. Write a one-sentence response confirming the plan.",
    "model": "resources; available; electrical; reserved. The book deadline is extended, but room reservations still require advance booking. “I’ll meet you at West Campus and wait in the reading area if I arrive early.”",
    "criteria": [
      "Use grammatical and contextual clues",
      "Separate general rules from exceptions",
      "Identify the requested action in a practical text"
    ]
  },
  {
    "week": 2,
    "skill": "Listening",
    "exam": "IELTS",
    "title": "IELTS Listening — maps, directions and matching",
    "teach": "Before a map task, locate the entrance, compass direction and existing landmarks. Follow the speaker’s route rather than guessing from the picture. Matching questions often contrast similar facilities. The practice below uses a verbal plan; draw it on paper before listening.",
    "text": "Guide: Welcome to the visitor centre. The entrance is on the south side, with reception immediately inside. To your left, on the west side of reception, is the cafe. Walk straight north from reception to reach the exhibition hall. The workshop room is east of the hall, and the toilets are on its west side. The shop used to be next to the cafe, but it is now east of reception. Please note that the cafe closes at four, while the exhibition remains open until five. Workshops require advance booking; the exhibition does not. If you need a quiet place for reading, use the garden behind the exhibition hall.",
    "questions": [
      {
        "question": "What is west of reception?",
        "options": [
          "The cafe",
          "The shop",
          "The workshop",
          "The garden"
        ],
        "correct": 0
      },
      {
        "question": "Where is the workshop room?",
        "options": [
          "South of reception",
          "West of the cafe",
          "East of the exhibition hall",
          "North of the garden"
        ],
        "correct": 2
      },
      {
        "question": "Which activity requires advance booking?",
        "options": [
          "Entering the exhibition",
          "Using the shop",
          "Attending a workshop",
          "Visiting the cafe"
        ],
        "correct": 2
      },
      {
        "question": "Where is the shop now?",
        "options": [
          "Next to the cafe",
          "East of reception",
          "Behind the garden",
          "West of the hall"
        ],
        "correct": 1
      }
    ],
    "task": "Draw a south entrance, central reception and north exhibition hall. Listen without the transcript and label cafe, shop, workshop, toilets and garden. Match each facility to its opening or booking rule. Replay to check the changed shop location.",
    "model": "Cafe: west of reception. Shop: east of reception. Workshop: east of the hall. Toilets: west of the hall. Garden: behind the hall. The old shop location is a distractor. Check the map from the fixed south entrance. The workshop needs booking; the exhibition stays open later than the cafe and does not require booking.",
    "criteria": [
      "Follow directions from a fixed starting point",
      "Recognize changes and contrasts",
      "Match the correct facility to each rule"
    ]
  },
  {
    "week": 2,
    "skill": "Listening",
    "exam": "TOEFL",
    "title": "TOEFL 2026 Listening — choose a response and announcements",
    "teach": "Choose-a-response items test a reply that fits the speaker’s intention: a request, suggestion, apology or question. Announcements test purpose and essential actions. Listen for meaning, not merely a repeated word. Short spoken stimuli in this practice use browser speech, not official ETS audio.",
    "text": "Student: Could you tell me where I can collect my new ID card?\nAssistant: At the student services desk, after ten tomorrow.\nStudent: I’m sorry, I’ve left my application number at home.\nAssistant: That’s all right. We can look it up using your name.\n\nAnnouncement: The shuttle bus will not stop outside the science building this afternoon because road repairs are taking place there. Please use the temporary stop beside the sports hall. The route and ticket price remain unchanged. The normal stop is expected to reopen tomorrow morning. Passengers travelling to the north residence should still take the blue shuttle, not the green one.",
    "questions": [
      {
        "question": "Best reply to “Could you tell me where I can collect my ID?”",
        "options": [
          "I enjoy collecting things.",
          "At the student services desk.",
          "I have never seen that film.",
          "You should study science."
        ],
        "correct": 1
      },
      {
        "question": "What can the assistant use instead of the application number?",
        "options": [
          "A ticket price",
          "A name",
          "A bus route",
          "A residence code"
        ],
        "correct": 1
      },
      {
        "question": "Why has the shuttle stop changed?",
        "options": [
          "A ticket-price increase",
          "Road repairs",
          "A new residence",
          "A sports event"
        ],
        "correct": 1
      },
      {
        "question": "Which shuttle goes to the north residence?",
        "options": [
          "Green",
          "Both colours",
          "Blue",
          "Neither"
        ],
        "correct": 2
      }
    ],
    "task": "Listen once. Give suitable spoken replies to: “Would you mind closing the window?”; “Why don’t we meet after class?”; “I’m afraid the room is already booked.” Then write the temporary stop location and what remains unchanged.",
    "model": "“Not at all, I’ll close it.” “That sounds good; what time?” “Is there another room available?” Temporary stop: beside the sports hall. The route and price are unchanged. Each reply responds to intention rather than a repeated word. A request invites action, a suggestion invites agreement, and a problem may invite an alternative.",
    "criteria": [
      "Respond to communicative intention",
      "Identify the announcement’s purpose",
      "Retain location, time and exceptions"
    ]
  },
  {
    "week": 2,
    "skill": "Exam Overview & Strategy",
    "exam": "Both",
    "title": "Week 2 checkpoint — evidence, distractors and error log",
    "teach": "Use a checkpoint to diagnose errors, not invent an IELTS band or TOEFL scaled score. Separate vocabulary gaps, misunderstood instructions, missed corrections and unsupported inferences. For each mistake, write the evidence, the reason your choice failed and a specific next drill.",
    "text": "A campus recycling pilot began in March in two residence halls. New bins accepted paper and plastic, but not food waste. Staff initially planned to collect waste every Wednesday. After students reported overflowing bins, collection moved to Monday and Thursday. The pilot will run until June before a decision is made about other buildings.\n\nCoordinator: We considered including glass, but the contractor cannot process it at this site. Please keep glass out of the new bins. Our first report shows less mixed waste, although we have not yet calculated financial savings. We would like students to complete the feedback form by Friday, even if they have not used the bins.",
    "questions": [
      {
        "question": "The pilot accepts food waste.",
        "options": [
          "True",
          "False",
          "Not Given"
        ],
        "correct": 1
      },
      {
        "question": "The pilot has already saved a large amount of money.",
        "options": [
          "True",
          "False",
          "Not Given"
        ],
        "correct": 2
      },
      {
        "question": "Which collection schedule is current?",
        "options": [
          "Wednesday only",
          "Monday and Thursday",
          "Friday only",
          "Every day"
        ],
        "correct": 1
      },
      {
        "question": "Who is asked to submit feedback?",
        "options": [
          "Only students who used the bins",
          "Only staff",
          "Students, including non-users",
          "Only the contractor"
        ],
        "correct": 2
      }
    ],
    "task": "Complete this mini-checkpoint in 12 minutes: read the first paragraph and listen to the coordinator paragraph with the text hidden. After answering, write an error-log entry with evidence, error category and a correction plan. Complete one official timed reading or listening sample for your chosen exam this week.",
    "model": "Financial savings: NOT GIVEN. Less mixed waste is reported, but savings have not been calculated. Error category: unsupported inference. Next drill: distinguish a measured outcome from an unmeasured one in five passages.",
    "criteria": [
      "Base every answer on available evidence",
      "Record actionable error categories",
      "Compare practice accuracy without claiming an official score"
    ]
  },
  {
    "week": 3,
    "skill": "Writing",
    "exam": "IELTS",
    "title": "IELTS Academic Task 1 — charts and comparisons",
    "teach": "Write at least 150 words in about 20 minutes. Introduce the visual, give a clear overview and select key comparisons. Do not invent causes or opinions. Figures below are a practice data table: use them as the visual input. Task 1 assesses task achievement, coherence/cohesion, lexical resource and grammar.",
    "text": "Practice table: Percentage of commuters using each main travel mode in Riverton.\nMode | 2010 | 2020\nCar | 60% | 45%\nBus | 25% | 30%\nBicycle | 10% | 20%\nWalking | 5% | 5%\n\nCars remained the most common choice in both years, but their share declined by 15 percentage points. Cycling doubled, while walking was unchanged. The data describe proportions, not the total number of travellers. A rise from 10% to 20% is a ten-percentage-point increase and a doubling of the original share. The table does not establish why people changed their travel habits.",
    "questions": [
      {
        "question": "Which is the strongest overview?",
        "options": [
          "All modes increased.",
          "Cars remained most common while cycling gained share.",
          "Cars became the least popular mode.",
          "Walking doubled."
        ],
        "correct": 1
      },
      {
        "question": "What happened to the bicycle share?",
        "options": [
          "It fell by half.",
          "It stayed constant.",
          "It doubled.",
          "It tripled."
        ],
        "correct": 2
      },
      {
        "question": "The car share fell by how many percentage points?",
        "options": [
          "15",
          "25",
          "45",
          "60"
        ],
        "correct": 0
      },
      {
        "question": "Which statement invents information?",
        "options": [
          "Walking stayed at 5%.",
          "Bus use reached 30%.",
          "Cycling rose because fuel became expensive.",
          "Car use declined."
        ],
        "correct": 2
      }
    ],
    "task": "In 20 minutes, write at least 150 words summarizing the table. Include an introduction, an overview and two detail paragraphs. Compare proportions accurately and do not explain causes that the data do not show.",
    "model": "The table compares the proportions of commuters using four transport modes in Riverton in 2010 and 2020. Overall, cars remained the leading mode despite a decline, while cycling showed the largest proportional growth. Walking was unchanged. Car use fell from 60% to 45%, whereas bus use increased from 25% to 30%. The share of cyclists doubled from 10% to 20%, closing part of the gap with buses. Walking accounted for just 5% in both years. This is an outline excerpt, not a full 150-word response.",
    "criteria": [
      "Provide a clear overview",
      "Select and compare key figures",
      "Distinguish percentages from percentage points",
      "Avoid unsupported explanations"
    ]
  },
  {
    "week": 3,
    "skill": "Writing",
    "exam": "IELTS",
    "title": "IELTS Task 1 — processes, maps and General Training letters",
    "teach": "Academic Task 1 may show a process or maps as well as numerical data. Describe stages in order and use passive structures when the actor is irrelevant. For General Training, Task 1 is a letter of at least 150 words: cover all three bullet points and choose an appropriate tone. These are alternative test versions, not extra sections of one test.",
    "text": "Process: Used glass bottles are collected from local bins. They are transported to a processing centre, where metal lids are removed. The glass is sorted by colour and washed. It is then crushed and heated until it melts. The molten glass is shaped into new bottles, cooled and sent to manufacturers.\n\nMap comparison: In 2010, a town square contained a car park in the west and a small garden in the east. By 2025, the car park had been replaced by a pedestrian plaza. The garden was enlarged, and a cycle path was added along the northern edge. The fountain in the centre remained unchanged.\n\nGeneral Training situation: You borrowed a book from a friend and damaged it. Write to explain what happened, apologise and offer a solution.",
    "questions": [
      {
        "question": "What happens immediately after colour sorting?",
        "options": [
          "Heating",
          "Washing",
          "Transport to manufacturers",
          "Collection"
        ],
        "correct": 1
      },
      {
        "question": "Which passive sentence accurately describes the process?",
        "options": [
          "The glass is crushed before it is melted.",
          "The glass crushes before it melts lids.",
          "Manufacturers are collected in bins.",
          "Bottles are cooled before collection."
        ],
        "correct": 0
      },
      {
        "question": "What remained unchanged in the square?",
        "options": [
          "The car park",
          "The garden size",
          "The central fountain",
          "The northern path"
        ],
        "correct": 2
      },
      {
        "question": "Which tone fits the letter to a friend?",
        "options": [
          "Warm and apologetic",
          "Threatening and legalistic",
          "Impersonal scientific",
          "Promotional"
        ],
        "correct": 0
      }
    ],
    "task": "Choose your test version. Academic: write at least 150 words in 20 minutes on the process OR the map changes. General Training: write at least 150 words to your friend covering all three points. Check sequence, location or letter tone as appropriate.",
    "model": "Process overview: Glass recycling is a sequence that turns collected bottles into new containers through sorting, cleaning, melting and shaping. Letter opening: Dear Lina, I’m really sorry, but I accidentally damaged the book you lent me when my water bottle leaked in my bag. I’d like to replace it with a new copy.",
    "criteria": [
      "Choose the correct test-version task",
      "Describe all main stages or changes",
      "Cover every letter bullet point",
      "Maintain an appropriate register"
    ]
  },
  {
    "week": 3,
    "skill": "Writing",
    "exam": "IELTS",
    "title": "IELTS Task 2 — argument, development and revision",
    "teach": "Write at least 250 words in about 40 minutes. Task 2 carries twice the weight of Task 1 in the Writing score. Identify whether the question asks for an opinion, both views, advantages/disadvantages, causes/solutions or two direct questions. Develop reasons with relevant examples and maintain a clear position.",
    "text": "Essay question: Some people think universities should focus on practical job skills, while others believe they should provide a broad academic education. Discuss both views and give your own opinion.\n\nA practical curriculum can make the transition into employment easier. For example, nursing students need supervised clinical practice rather than theory alone. However, a narrow focus on current job tasks can become outdated as technology changes. A broad education can develop analytical thinking and the ability to learn new skills, although it must still connect ideas with real situations.\n\nA balanced position is that universities should combine strong disciplinary knowledge with practical applications. To answer the question fully, an essay must explain both viewpoints and state the writer’s own judgement. Merely listing several professions does not develop an argument.",
    "questions": [
      {
        "question": "What must the response include?",
        "options": [
          "Only the writer’s opinion",
          "Both views and the writer’s opinion",
          "A description of a chart",
          "A letter to a university"
        ],
        "correct": 1
      },
      {
        "question": "Which example supports practical training?",
        "options": [
          "Supervised clinical practice for nurses",
          "The number of university buildings",
          "The weather on campus",
          "A list of unrelated hobbies"
        ],
        "correct": 0
      },
      {
        "question": "What is the risk of a narrow job-only focus?",
        "options": [
          "All jobs disappear immediately",
          "Current tasks may become outdated",
          "Students never find work",
          "Theory has no value"
        ],
        "correct": 1
      },
      {
        "question": "What does an effective body paragraph need?",
        "options": [
          "An unsupported claim only",
          "A reason, explanation and relevant support",
          "Many memorized quotations",
          "An unrelated personal story"
        ],
        "correct": 1
      }
    ],
    "task": "Plan for 5 minutes, write for 30 and edit for 5. Produce at least 250 words answering the question. Underline your position and check that both views receive explanation. In your revision, improve one weak example and remove one unsupported absolute claim.",
    "model": "Position: Universities should integrate practical experience into a broad academic foundation. Paragraph plan: explain employability benefits with the nursing example; explain adaptability benefits with changing technology; conclude that combining the approaches is preferable. This is a planning model, not a complete essay.",
    "criteria": [
      "Answer every part of the question",
      "Maintain a clear position",
      "Develop relevant reasons and examples",
      "Use cohesive paragraphs and accurate language"
    ]
  },
  {
    "week": 3,
    "skill": "Writing",
    "exam": "TOEFL",
    "title": "TOEFL 2026 Writing — Write an Email",
    "teach": "The current TOEFL email task asks you to communicate for a specific purpose in an academic or social setting. Address all requested points, choose the appropriate tone and make the next action clear. Practise a 7-minute response. Email writing replaced older long integrated-writing preparation in the updated test.",
    "text": "You are working on a group presentation. Your teammate Alex has missed two planning meetings, and the group must submit slides on Friday. You want to resolve the problem politely rather than blame Alex.\n\nWrite an email to Alex. Explain why the missed meetings have affected preparation. Suggest a specific way Alex can contribute before the deadline. Ask Alex to confirm whether the suggested plan is possible.\n\nThe group has already divided the presentation into an introduction, evidence section and conclusion. The evidence section still needs two reliable sources and a short explanation of each. The group can meet online on Thursday at 6 p.m. Alex may have a legitimate scheduling difficulty, so an effective email should invite a reply while making the deadline unmistakable.",
    "questions": [
      {
        "question": "Which opening best fits this situation?",
        "options": [
          "You always ruin everything.",
          "Hi Alex, I hope you’re well. We need to finalise our slides by Friday.",
          "To whom it may concern: I demand compensation.",
          "Hey, forget the presentation."
        ],
        "correct": 1
      },
      {
        "question": "Which request is most specific?",
        "options": [
          "Do something soon.",
          "Find two reliable sources for the evidence section by Thursday.",
          "Be better.",
          "Write every section without discussion."
        ],
        "correct": 1
      },
      {
        "question": "Which point must the email include?",
        "options": [
          "A threat of automatic failure",
          "A request to confirm the plan",
          "A detailed biography",
          "A price list"
        ],
        "correct": 1
      },
      {
        "question": "Why avoid blaming language?",
        "options": [
          "The deadline is irrelevant",
          "It supports constructive cooperation",
          "The task must be informal slang",
          "Alex cannot reply"
        ],
        "correct": 1
      }
    ],
    "task": "Write the email in 7 minutes. Cover the effect of missed meetings, a specific contribution and a request for confirmation. Edit for polite but clear language. Compare against the checklist, not an invented official score.",
    "model": "Hi Alex, I hope you’re well. Because we missed your input at the last two meetings, the evidence section is still incomplete. Could you find two reliable sources and add a brief explanation of each by Thursday afternoon? We can meet online at 6 p.m. to combine our slides before Friday’s deadline. Please let me know whether that works for you or if you need a different arrangement. Thanks, Noor.",
    "criteria": [
      "Fulfil all requested points",
      "Use appropriate tone and clear organisation",
      "Give a specific action and deadline",
      "Use accurate grammar and vocabulary"
    ]
  },
  {
    "week": 3,
    "skill": "Writing",
    "exam": "TOEFL",
    "title": "TOEFL 2026 Writing — Academic Discussion",
    "teach": "The Academic Discussion task gives a professor’s question and students’ contributions. In 10 minutes, add a relevant position with explanation and support, normally aiming for at least 100 words. Acknowledge another viewpoint where useful but contribute your own reasoning rather than copying the posts.",
    "text": "Professor: Cities have limited transport budgets. Should they prioritise public buses or build more cycle routes? Explain your view.\n\nLena: I favour buses because they can serve older residents and people travelling long distances. Good public transport should be accessible to people who cannot cycle.\n\nOmar: I think cycle routes deserve more investment. Cycling reduces pollution and can make short trips faster if riders are protected from traffic.\n\nYour contribution should address the budget choice. You may agree with one student, combine elements of both views or take another justified position. A relevant example would explain who benefits and how, rather than simply claim that one option is always perfect.",
    "questions": [
      {
        "question": "Which response adds a relevant contribution?",
        "options": [
          "Both posts are written in English.",
          "Buses should come first on long routes, with protected cycling links for short trips.",
          "I prefer online shopping.",
          "Cities should stop all travel."
        ],
        "correct": 1
      },
      {
        "question": "What is Lena’s main reason?",
        "options": [
          "Buses suit some people who cannot cycle.",
          "Buses never pollute.",
          "Cycle routes are free.",
          "Older residents all own cars."
        ],
        "correct": 0
      },
      {
        "question": "How can you use another student’s view?",
        "options": [
          "Copy it word for word",
          "Build on it with your own explanation",
          "Ignore the professor’s question",
          "Only repeat the student’s name"
        ],
        "correct": 1
      },
      {
        "question": "What makes an example useful?",
        "options": [
          "It is unrelated but impressive.",
          "It connects the policy to a concrete outcome.",
          "It uses the most difficult words.",
          "It guarantees a score."
        ],
        "correct": 1
      }
    ],
    "task": "In 10 minutes, write a contribution of at least 100 words. State your priority, explain it and give one concrete example. Refer to a classmate’s point without copying. Reserve a final minute to check clarity and sentence accuracy.",
    "model": "I would prioritise reliable buses while adding a small number of safe cycling connections. Lena is right that buses serve people who cannot cycle, especially residents travelling across the city. If buses are infrequent, those passengers may have no practical alternative to a car. However, Omar’s pollution point is important too. A protected route between a university and a bus station could help cyclists complete the last part of a journey safely. With a limited budget, improving the most heavily used bus routes first would reach more residents, while targeted cycle links would support shorter trips.",
    "criteria": [
      "Make a relevant independent contribution",
      "Support a clear position",
      "Engage appropriately with the discussion",
      "Show range and accuracy without copying"
    ]
  },
  {
    "week": 4,
    "skill": "Speaking",
    "exam": "IELTS",
    "title": "IELTS Speaking Part 2 — cue-card long turn",
    "teach": "Part 2 includes one minute of preparation and a talk of up to two minutes, followed by brief follow-up questions. Make notes rather than write sentences. Organise a story around setting, action, result and significance. Do not stop after answering the bullet points with one sentence each.",
    "text": "Cue card: Describe a skill you learned that was useful to you. Say what the skill was, when and how you learned it, how you used it, and why it was useful.\n\nCandidate’s notes: spreadsheets — first university project — short tutorial + practice — organised survey data — spotted missing entries — saved team time — now use for budgets.\n\nModel excerpt: A skill that has been surprisingly useful is working with spreadsheets. I learned the basics during my first university project, when our team needed to organise survey results. Initially, I entered everything manually and made several mistakes. A classmate showed me how to sort rows and use simple formulas. After practising, I could identify missing entries and calculate totals much faster. What made the skill valuable was not just speed: it also helped us check our work consistently.",
    "questions": [
      {
        "question": "What is the preparation time?",
        "options": [
          "One minute",
          "Five minutes",
          "Ten minutes",
          "No preparation"
        ],
        "correct": 0
      },
      {
        "question": "Which notes are most useful?",
        "options": [
          "A full memorized essay",
          "Keywords in a logical sequence",
          "Only the topic title",
          "Unrelated rare vocabulary"
        ],
        "correct": 1
      },
      {
        "question": "What does the model explain beyond naming a skill?",
        "options": [
          "How it was learned and why it helped",
          "A university fee schedule",
          "The examiner’s background",
          "A guaranteed band score"
        ],
        "correct": 0
      },
      {
        "question": "How can a candidate develop the long turn?",
        "options": [
          "Repeat the same sentence",
          "Add a specific event and reflection",
          "Stop after ten seconds",
          "Read a prepared essay"
        ],
        "correct": 1
      }
    ],
    "task": "Prepare for 1 minute, then record a 2-minute long turn using the cue card. Listen back: identify one long hesitation, one repeated word and one unclear sentence. Record a second attempt with better organisation, not memorized wording.",
    "model": "Notes should be brief: skill; first challenge; who helped; practical example; result; why it matters now. Extend the model with a specific survey problem and a reflection on how your confidence changed.",
    "criteria": [
      "Sustain a coherent long turn",
      "Address the cue-card topic",
      "Use details and reflection",
      "Speak intelligibly with controlled pacing"
    ]
  },
  {
    "week": 4,
    "skill": "Speaking",
    "exam": "IELTS",
    "title": "IELTS Speaking Part 3 — abstract discussion",
    "teach": "Part 3 lasts around 4–5 minutes and develops the Part 2 topic into broader issues. Explain, compare, speculate and evaluate rather than rely only on personal stories. Use qualified claims such as “in many cases” when evidence does not support an absolute statement.",
    "text": "Examiner: Should schools teach more practical skills?\nCandidate: In many cases, yes. Skills such as managing a budget can help students become independent. However, practical teaching should complement subjects that develop reasoning rather than replace them entirely.\nExaminer: Is learning from a person better than learning online?\nCandidate: It depends on the skill. A teacher can correct a physical technique immediately, which is useful in swimming or music. Online resources are more flexible and let learners repeat explanations at their own pace. A combination often works well.\nExaminer: How might workplace training change in the future?\nCandidate: I expect shorter training modules to become more common as jobs change. Employers may also need to help workers evaluate information, because access to material does not automatically mean understanding it.",
    "questions": [
      {
        "question": "What makes “It depends on the skill” effective here?",
        "options": [
          "It avoids giving any answer.",
          "It introduces a justified comparison.",
          "It changes the topic.",
          "It claims all learning is identical."
        ],
        "correct": 1
      },
      {
        "question": "Which example supports immediate personal correction?",
        "options": [
          "Swimming technique",
          "Reading a bus timetable",
          "Choosing a font",
          "Looking up a date"
        ],
        "correct": 0
      },
      {
        "question": "Which claim is appropriately qualified?",
        "options": [
          "Every school is useless.",
          "In many cases, practical skills support independence.",
          "Online teaching is always perfect.",
          "No worker needs training."
        ],
        "correct": 1
      },
      {
        "question": "What is the candidate’s future prediction?",
        "options": [
          "All teachers will disappear.",
          "Shorter training modules may become more common.",
          "Jobs will never change.",
          "Information guarantees understanding."
        ],
        "correct": 1
      }
    ],
    "task": "Record 45–60-second answers: Who should pay for workplace training? Which skills are hardest to learn independently? Has technology made learning more equal? For each, state a view, explain it, give an example and consider a limitation.",
    "model": "Employers should usually fund training directly related to a job because they benefit from improved performance. For example, new safety equipment requires clear instruction. Workers may choose to fund broader interests themselves, although support would help people with limited income.",
    "criteria": [
      "Develop general ideas logically",
      "Compare and evaluate alternatives",
      "Qualify claims appropriately",
      "Use examples without drifting off topic"
    ]
  },
  {
    "week": 4,
    "skill": "Speaking",
    "exam": "TOEFL",
    "title": "TOEFL 2026 Speaking — Listen and Repeat",
    "teach": "The updated TOEFL Speaking section includes Listen and Repeat and Take an Interview, rather than the older four independent/integrated tasks. In repetition practice, preserve words, grammatical endings and meaning. Begin with short chunks, then repeat the whole sentence at a clear, natural pace. Synthetic speech is a rehearsal aid, not official test audio.",
    "text": "Welcome to the university science centre.\nThe information desk is beside the main entrance.\nPlease leave large bags in the lockers downstairs.\nThe guided tour begins in ten minutes near the exhibition hall.\nIf you have booked a workshop, show your confirmation email to the assistant.\nVisitors who need step-free access should use the lift at the end of the corridor.\nAlthough photography is permitted in most areas, it is not allowed during laboratory demonstrations.",
    "questions": [
      {
        "question": "Original: “The information desk is beside the main entrance.” Which repetition preserves it?",
        "options": [
          "The information desk is beside the main entrance.",
          "The entrance is beside a different desk.",
          "The desk was outside yesterday.",
          "The information is mainly beside it."
        ],
        "correct": 0
      },
      {
        "question": "Original: “Please leave large bags in the lockers downstairs.” Which detail must remain?",
        "options": [
          "Lockers downstairs",
          "A cafe upstairs",
          "A lecture tomorrow",
          "Small notebooks"
        ],
        "correct": 0
      },
      {
        "question": "What does the last sentence contrast?",
        "options": [
          "Photography generally allowed but not during demonstrations",
          "All photography banned",
          "Laboratories always closed",
          "Visitors and staff fees"
        ],
        "correct": 0
      },
      {
        "question": "Which practice habit improves accuracy?",
        "options": [
          "Drop endings to speak faster",
          "Repeat chunks, then the full sentence",
          "Replace difficult words with any synonym",
          "Add unrelated details"
        ],
        "correct": 1
      }
    ],
    "task": "Listen to each sentence separately using the practice audio, then repeat it without looking. Record your voice on your device and compare word order, endings and stress. Repeat the longest sentence in meaningful chunks before a complete attempt.",
    "model": "Chunking: Although photography is permitted / in most areas, / it is not allowed / during laboratory demonstrations. Keep “although”, “not” and the plural ending in “demonstrations”; these carry important meaning.",
    "criteria": [
      "Preserve the supplied wording",
      "Retain grammatical endings",
      "Use intelligible rhythm and stress",
      "Avoid omissions and added content"
    ]
  },
  {
    "week": 4,
    "skill": "Speaking",
    "exam": "TOEFL",
    "title": "TOEFL 2026 Speaking — Take an Interview",
    "teach": "Interview tasks ask for spontaneous spoken responses about familiar experiences and opinions. Respond directly, develop a reason or example, and keep the answer relevant within the on-screen time. Practise 45-second responses; exact instructions on your booked test take priority. Do not prepare old integrated-speaking templates as if they were the current format.",
    "text": "Interviewer: Tell me about a place where you like to study.\nCandidate: I prefer the library because it is quiet and has enough desk space. When I study at home, I am often interrupted, so the library helps me concentrate.\nInterviewer: What do you do when a topic is difficult?\nCandidate: First I break it into smaller questions. Then I check the textbook or ask a classmate to explain one part. For example, that helped me understand a statistics assignment last term.\nInterviewer: Do you think students should study in groups?\nCandidate: Sometimes. Groups are useful for comparing explanations, but each person should prepare first. Otherwise, one student may do all the work while the others only listen.",
    "questions": [
      {
        "question": "What supports the first answer?",
        "options": [
          "A clear reason related to concentration",
          "A long list of every campus building",
          "A memorized unrelated quotation",
          "A price comparison"
        ],
        "correct": 0
      },
      {
        "question": "Which response addresses difficulty constructively?",
        "options": [
          "Give up immediately",
          "Break the topic into smaller questions",
          "Wait for every answer to appear",
          "Avoid asking for help"
        ],
        "correct": 1
      },
      {
        "question": "What limitation does the candidate identify about groups?",
        "options": [
          "No one can learn in a group.",
          "Unequal preparation can lead to unequal participation.",
          "Groups always cost money.",
          "Libraries ban discussion."
        ],
        "correct": 1
      },
      {
        "question": "What should guide response length?",
        "options": [
          "The actual task instructions and available time",
          "A fixed 250-word essay",
          "The length of a dictionary entry",
          "Speaking until interrupted at any cost"
        ],
        "correct": 0
      }
    ],
    "task": "Record 45-second responses: Describe your preferred way to learn a new skill. Tell us about a useful piece of feedback. Should universities require group projects? Use one relevant example for each and review clarity before recording again.",
    "model": "I learn a skill best by trying a small task and getting feedback. When I first used spreadsheets, I made a simple budget and asked a friend to check it. Her corrections helped me understand formulas better than watching several tutorials without practice.",
    "criteria": [
      "Answer promptly and relevantly",
      "Develop one clear idea",
      "Use specific examples",
      "Maintain intelligibility and grammatical control"
    ]
  },
  {
    "week": 4,
    "skill": "Exam Overview & Strategy",
    "exam": "Both",
    "title": "Week 4 checkpoint — writing and speaking feedback",
    "teach": "IELTS Writing and Speaking are assessed with separate criteria, not simply counted correct words. TOEFL constructed responses also require a qualified rubric-based judgement. Use teacher feedback to choose improvements. The website’s objective questions and checklist do not produce an official exam score.",
    "text": "Teacher feedback on Hana’s essay: Your position is clear, and the examples are relevant. However, the second paragraph repeats the first instead of developing another reason. Several singular subjects have plural verbs. You also use “on the other hand” where you are adding support rather than contrasting ideas.\n\nFeedback on her speaking: Your answer is understandable, but you pause after every few words. You give a useful example, then stop before explaining its significance. Try planning with keywords and grouping phrases naturally. Do not solve hesitation by speaking too quickly.\n\nHana’s revision plan is to replace the repeated paragraph with a distinct argument, check subject–verb agreement and record the same topic again with a fuller explanation. She will compare both versions and ask her teacher whether the identified issues have improved.",
    "questions": [
      {
        "question": "What should Hana revise in paragraph two?",
        "options": [
          "Add an unrelated topic",
          "Develop a distinct reason",
          "Repeat paragraph one more closely",
          "Remove every example"
        ],
        "correct": 1
      },
      {
        "question": "Which linker fits adding another supporting point?",
        "options": [
          "Furthermore",
          "On the other hand",
          "Despite this opposite result",
          "Nevertheless, always"
        ],
        "correct": 0
      },
      {
        "question": "Which sentence has correct agreement?",
        "options": [
          "Each student have a goal.",
          "Each student has a goal.",
          "Each student having a goal.",
          "Each students has a goal."
        ],
        "correct": 1
      },
      {
        "question": "How should Hana address speaking hesitation?",
        "options": [
          "Speak as fast as possible",
          "Use keywords and natural phrase groups",
          "Read a memorized essay",
          "Remove all explanation"
        ],
        "correct": 1
      }
    ],
    "task": "Submit one IELTS essay or TOEFL writing response and one speaking recording to your teacher. Write three revision priorities from feedback. Revise the response, record a second attempt and compare both versions. Keep practice scores separate from official test results.",
    "model": "Priority 1: a new reason in paragraph two. Priority 2: agreement check for singular subjects. Priority 3: phrase-level speaking practice plus an explanation after the example. Evidence of improvement should appear in the revised work.",
    "criteria": [
      "Use task-specific feedback",
      "Choose measurable revision priorities",
      "Revise and compare real responses",
      "Do not treat a checklist as an official grade"
    ]
  },
  {
    "week": 5,
    "skill": "Reading",
    "exam": "TOEFL",
    "title": "TOEFL 2026 Reading — academic passage and inference",
    "teach": "Academic passage questions require main ideas, details, vocabulary and supported inference. A plausible fact is not enough: choose what the passage actually supports. Distinguish correlation from causation and the author’s claim from a possible interpretation.",
    "text": "Urban trees can reduce surface temperatures by shading roads and buildings. They also release water vapour through their leaves, a process called transpiration. The cooling effect varies with tree species, water availability and the surrounding built environment. A row of young trees will not necessarily provide the same benefit as a mature canopy.\n\nResearchers comparing neighbourhoods have found associations between tree cover and lower summer temperatures. Yet wealthier areas may also have different building designs and less traffic. Those factors make it difficult to attribute every temperature difference to trees alone. For that reason, careful studies measure several environmental variables rather than treating tree cover as the sole explanation.\n\nCity planners must consider maintenance as well as planting. Trees need suitable soil and water, and some species may damage pavements or struggle in dry conditions. A successful programme therefore matches species to local conditions and budgets for long-term care.",
    "questions": [
      {
        "question": "What is the passage mainly about?",
        "options": [
          "Trees guarantee identical cooling everywhere.",
          "Tree cooling benefits depend on conditions and careful planning.",
          "Urban trees only damage roads.",
          "Traffic is unrelated to city temperature."
        ],
        "correct": 1
      },
      {
        "question": "“Attribute” in paragraph two most nearly means:",
        "options": [
          "Ascribe or explain as caused by",
          "Remove from a list",
          "Measure exactly",
          "Ignore completely"
        ],
        "correct": 0
      },
      {
        "question": "Why measure several variables?",
        "options": [
          "To avoid assuming trees explain every difference",
          "To prove water is unnecessary",
          "To eliminate all shade",
          "To count leaves only"
        ],
        "correct": 0
      },
      {
        "question": "What is a supported inference?",
        "options": [
          "Planting alone is insufficient without maintenance.",
          "Every mature tree saves the same amount.",
          "Wealthier areas have no traffic.",
          "Young trees cool more than every mature tree."
        ],
        "correct": 0
      }
    ],
    "task": "In 10 minutes, answer the passage questions and identify supporting sentences. Write a 60-word summary separating the cooling mechanisms, research limitation and planning implications. Then explain why association does not necessarily establish causation.",
    "model": "Trees cool cities through shade and transpiration, but their effect depends on species and local conditions. Other neighbourhood characteristics can influence observed temperature differences. Planners should therefore use careful evidence and fund appropriate long-term maintenance.",
    "criteria": [
      "Identify the central argument",
      "Support inference from the passage",
      "Interpret vocabulary in context",
      "Distinguish association from proven causation"
    ]
  },
  {
    "week": 5,
    "skill": "Listening",
    "exam": "IELTS",
    "title": "IELTS Listening — academic discussion and lecture notes",
    "teach": "Parts 3 and 4 cover educational discussion and an academic monologue. Track who holds each view, listen for signposts and anticipate the grammar of missing answers. Multiple answers must follow the stated instructions. Do not let a related but rejected option distract you.",
    "text": "Tutor: For your project, are you comparing two transport policies?\nStudent: We considered that, but the data were inconsistent. We’re now studying how bus frequency affects students’ attendance.\nTutor: How will you collect evidence?\nStudent: A questionnaire and timetable records. Interviews would take too long.\n\nLecturer: Today we will examine wetland restoration. First, wetlands can store water during heavy rainfall, reducing the pressure on downstream areas. Secondly, their vegetation provides habitats for a range of species. However, restoration requires more than simply adding water. If the original plant community has disappeared, managers may need to reintroduce native species. Monitoring is essential because the benefits can take several years to develop. The main challenge for many projects is maintaining funding after the initial construction stage.",
    "questions": [
      {
        "question": "What is the students’ chosen topic?",
        "options": [
          "Comparing two transport policies",
          "Bus frequency and student attendance",
          "Wetland funding",
          "Interview techniques"
        ],
        "correct": 1
      },
      {
        "question": "Which evidence source was rejected?",
        "options": [
          "Questionnaires",
          "Timetable records",
          "Interviews",
          "Attendance data"
        ],
        "correct": 2
      },
      {
        "question": "What may managers need to reintroduce?",
        "options": [
          "Native species",
          "Bus routes",
          "Construction tickets",
          "Foreign textbooks"
        ],
        "correct": 0
      },
      {
        "question": "What is a major ongoing challenge?",
        "options": [
          "Avoiding all monitoring",
          "Maintaining funding",
          "Removing every plant",
          "Ending projects after one day"
        ],
        "correct": 1
      }
    ],
    "task": "Listen once and complete lecture notes using NO MORE THAN TWO WORDS: wetlands store ___; managers may reintroduce ___; benefits may take several ___; ongoing challenge is ___. Then identify the project choice and the rejected method in the discussion.",
    "model": "water; native species; years; funding. Discussion: bus frequency and attendance, using questionnaires and timetable records; interviews were rejected because they would take too long.",
    "criteria": [
      "Follow topic shifts and rejected options",
      "Capture key lecture points",
      "Anticipate grammatical answer forms",
      "Respect note-completion limits"
    ]
  },
  {
    "week": 5,
    "skill": "Listening",
    "exam": "TOEFL",
    "title": "TOEFL 2026 Listening — conversation and academic talk",
    "teach": "Current TOEFL listening also includes conversations and academic talks. Note the purpose, problem, solution and speaker attitude. In an academic talk, capture the main explanation and how examples support it. Avoid transcribing every word.",
    "text": "Student: I signed up for the field trip, but I have a laboratory class at the same time.\nAdviser: The department is offering a second trip on Saturday. You can switch without paying again, but email the organiser today because places are limited.\nStudent: That would solve it. Will the assignment deadline change?\nAdviser: No, the report is still due next Wednesday.\n\nProfessor: Some animals learn through observation. A young bird may watch an older bird open a seed container and later attempt the same action. However, observing success does not mean the learner copies every movement. It may learn only that food is available in that location. To distinguish imitation from this simpler process, researchers change the container’s position or the action needed to open it. The experiment is designed to test what information the animal actually acquired, not merely whether it found food.",
    "questions": [
      {
        "question": "What solution does the adviser offer?",
        "options": [
          "Cancel the report",
          "Switch to the Saturday trip",
          "Skip the laboratory class",
          "Pay for a new course"
        ],
        "correct": 1
      },
      {
        "question": "What remains unchanged?",
        "options": [
          "The trip date",
          "The report deadline",
          "The number of places",
          "The organiser’s address"
        ],
        "correct": 1
      },
      {
        "question": "Why change the container or required action?",
        "options": [
          "To test what the bird learned",
          "To prevent every bird from eating",
          "To teach university students",
          "To prove all observation is imitation"
        ],
        "correct": 0
      },
      {
        "question": "What distinction is central to the talk?",
        "options": [
          "Finding food versus copying a specific action",
          "Saturday versus Wednesday",
          "Young birds versus mammals only",
          "Seed colour versus ticket price"
        ],
        "correct": 0
      }
    ],
    "task": "Listen with the transcript hidden. Note: student problem → solution → action today → unchanged deadline. For the talk, note claim → example → alternative explanation → experiment. Give a 45-second oral summary using notes rather than a full transcript.",
    "model": "The student should email today to switch to Saturday; the report remains due Wednesday. The professor distinguishes copying an action from learning a food location, using changed conditions to test the difference.",
    "criteria": [
      "Track the problem and practical next step",
      "Understand purpose and attitude",
      "Connect examples to the main explanation",
      "Use selective notes rather than transcription"
    ]
  },
  {
    "week": 5,
    "skill": "Writing",
    "exam": "Both",
    "title": "Timed writing workshop — accuracy under pressure",
    "teach": "Use the timings and task requirements for your chosen exam. IELTS: 20 minutes for Task 1 and 40 for Task 2. TOEFL practice: sentence building, 7-minute email and 10-minute discussion. Plan briefly, produce a complete response and reserve time to edit. This workshop is not an official scoring service.",
    "text": "IELTS Academic practice table: Students choosing online modules at a college: 2018, 20%; 2021, 45%; 2024, 40%. Face-to-face modules: 2018, 80%; 2021, 55%; 2024, 60%. Task 1: summarise and compare. Task 2: Some people believe all university lectures should be available online. To what extent do you agree or disagree?\n\nTOEFL Email: You cannot attend a scheduled meeting with your academic adviser. Explain the problem, propose two alternative times and ask for confirmation.\n\nTOEFL Discussion: Professor asks whether recorded lectures improve learning. Student A says they allow repetition; Student B says attendance may fall. Add your own reasoned view.\n\nEditing priorities: check whether every instruction was answered, whether each paragraph has a purpose, whether subjects agree with verbs, and whether examples actually support the position.",
    "questions": [
      {
        "question": "Which Task 1 overview is accurate?",
        "options": [
          "Online selection rose overall but peaked in 2021.",
          "Online selection increased every year.",
          "Face-to-face fell to zero.",
          "Both modes were always equal."
        ],
        "correct": 0
      },
      {
        "question": "What does the TOEFL email require?",
        "options": [
          "Only an apology",
          "A problem, two alternative times and confirmation request",
          "A research essay",
          "A graph summary"
        ],
        "correct": 1
      },
      {
        "question": "Which is a relevant discussion contribution?",
        "options": [
          "Recordings help review, but guided questions can keep students engaged.",
          "The college has three gates.",
          "I dislike umbrellas.",
          "Every lecture must be exactly the same."
        ],
        "correct": 0
      },
      {
        "question": "What should final editing prioritise?",
        "options": [
          "Adding rare words regardless of meaning",
          "Task completion and clear accurate language",
          "Changing every sentence to passive",
          "Removing all examples"
        ],
        "correct": 1
      }
    ],
    "task": "Choose IELTS or TOEFL. IELTS: complete the table response (150+ words) and essay (250+ words) in 60 minutes. TOEFL: spend 7 minutes on the email and 10 on the discussion (100+ words). Submit your writing to your teacher for criterion-based feedback.",
    "model": "IELTS overview: Online modules became more popular overall, peaking at 45% in 2021 before a small decline; face-to-face remained the majority throughout. TOEFL email plan: explain the clash, offer Tuesday 10 a.m. or Thursday 2 p.m., ask which time suits the adviser.",
    "criteria": [
      "Finish the selected exam’s tasks within time",
      "Cover all required points",
      "Use clear organisation and relevant support",
      "Revise recurring language errors"
    ]
  },
  {
    "week": 5,
    "skill": "Exam Overview & Strategy",
    "exam": "Both",
    "title": "Test-day strategy — pacing, access and recovery",
    "teach": "Check the current official rules for identification, booking, accessibility, permitted materials and test delivery. TOEFL Reading/Listening adapt, so section lengths can vary; follow the live instructions. IELTS Reading allows 60 minutes including answer entry. Neither exam penalises an incorrect objective answer with a negative mark, but guessing is not a replacement for understanding.",
    "text": "Two days before her exam, Salma checks that the name on her booking matches the identification required by the test centre. She confirms the location and journey time rather than relying on a friend’s old directions. She has already requested any access arrangements through the official process.\n\nDuring practice, Salma notices that she loses several minutes on a difficult reading question. Her revised plan is to move on where navigation rules permit and return later, rather than allow one item to prevent completion of a section. In listening, she keeps following the recording after missing a detail instead of mentally replaying the missed question. After a speaking hesitation, she continues with the next clear idea. These routines help her recover without pretending that every answer will be perfect.",
    "questions": [
      {
        "question": "What should Salma check before test day?",
        "options": [
          "Only her friend’s advice",
          "Official ID requirements and booking details",
          "A guessed arrival time",
          "An unofficial score promise"
        ],
        "correct": 1
      },
      {
        "question": "After missing a listening detail, what is the best recovery?",
        "options": [
          "Stop following the recording",
          "Keep listening for the next item",
          "Restart the official audio herself",
          "Ask another candidate"
        ],
        "correct": 1
      },
      {
        "question": "When may she return to a difficult reading item?",
        "options": [
          "Regardless of navigation rules",
          "Where the actual test navigation permits it",
          "Only after the score is released",
          "Never in any exam"
        ],
        "correct": 1
      },
      {
        "question": "What is a sensible purpose of practice routines?",
        "options": [
          "Guarantee a maximum score",
          "Reduce avoidable time loss and support recovery",
          "Replace language learning entirely",
          "Ignore task instructions"
        ],
        "correct": 1
      }
    ],
    "task": "Write a test-day checklist with identification, location, arrival instructions, access arrangements and score recipients. Practise a recovery routine: skip one difficult practice question, finish the rest and return where allowed. Verify delivery-specific timing with the official provider.",
    "model": "Checklist: accepted original identification; matching booking name; confirmed venue or home-test requirements; arrival instructions; approved access arrangements; institutions receiving scores. Recovery: breathe, refocus on the next task and obey the test’s navigation rules.",
    "criteria": [
      "Verify current official instructions",
      "Use section-appropriate pacing",
      "Recover without losing subsequent answers",
      "Avoid promises of guaranteed scores"
    ]
  },
  {
    "week": 6,
    "skill": "Exam Overview & Strategy",
    "exam": "IELTS",
    "title": "IELTS final practice — four-skill mini-mock",
    "teach": "This is a short four-skill rehearsal, not a full IELTS paper or band prediction. Complete an official full-length IELTS sample separately: Listening 40 questions, Reading 40, Writing Tasks 1 and 2, and a three-part Speaking interview. Use a teacher to review productive skills.",
    "text": "Reading: A university introduced free reusable cups to reduce disposable waste. Students paid a refundable deposit and could return cups to any campus cafe. In the first term, disposable-cup use fell by 40%. However, staff found that some students kept the cups at home, reducing the stock available during busy periods. The university added return boxes near residence halls rather than increasing the deposit. It has not yet measured the programme’s overall carbon footprint.\n\nListening script: Cafe manager: The return boxes will be installed on Monday, not Friday as originally planned. Students can return cups between eight in the morning and nine in the evening. Refunds are issued electronically; staff do not pay cash. Please bring your student card if you want the deposit returned to your account.",
    "questions": [
      {
        "question": "Disposable-cup use fell in the first term.",
        "options": [
          "True",
          "False",
          "Not Given"
        ],
        "correct": 0
      },
      {
        "question": "The programme has a proven lower overall carbon footprint.",
        "options": [
          "True",
          "False",
          "Not Given"
        ],
        "correct": 2
      },
      {
        "question": "When will the return boxes be installed?",
        "options": [
          "Friday",
          "Monday",
          "Sunday",
          "Wednesday"
        ],
        "correct": 1
      },
      {
        "question": "How are refunds issued?",
        "options": [
          "In cash only",
          "Electronically",
          "As free books",
          "Through residence keys"
        ],
        "correct": 1
      }
    ],
    "task": "Mini-mock: 8-minute reading; one listening play followed by answers; 20-minute Academic Task 1 on disposable-cup use before/after (100 units to 60); 40-minute Task 2: Should universities ban disposable packaging? Give your opinion (250+ words). Speaking: Part 1 daily habits; Part 2 describe a useful change (1-minute prep, 2-minute talk); Part 3 discuss responsibility for waste reduction.",
    "model": "Reading evidence: cup use fell 40%, but carbon impact has not been measured. Listening corrections: Monday; electronic refund; student card. Task 1 overview should describe a fall from 100 to 60 units without inventing causes. Writing and Speaking require teacher review.",
    "criteria": [
      "Complete all four practice skills",
      "Use the correct writing lengths and timing",
      "Review evidence for objective errors",
      "Get separate rubric feedback on writing and speaking"
    ]
  },
  {
    "week": 6,
    "skill": "Exam Overview & Strategy",
    "exam": "TOEFL",
    "title": "TOEFL 2026 final practice — current-task mini-mock",
    "teach": "This is a fixed mini-mock, not an adaptive TOEFL simulation or scaled-score prediction. Rehearse all current tasks, then use an official ETS full-length practice test. Current Reading/Listening use adaptive delivery; Writing includes sentence building, email and discussion; Speaking includes repetition and interview.",
    "text": "Daily-life reading: The careers office has moved Thursday’s CV workshop from Room 8 to Room 12. It still begins at 2 p.m. Bring a printed CV; booking is required by Wednesday noon.\n\nAcademic reading: Sleep supports the consolidation of some kinds of memory. Researchers compare performance before and after sleep, but also consider practice and time of day. An improvement after sleep alone does not show that every memory task benefits equally.\n\nListening script: Assistant: The workshop is still at two, but it’s in Room Twelve. If you haven’t booked, email us before noon Wednesday. Professor: In a memory study, we compare a sleeping group with a waking group to separate the effect of sleep from simple repetition. The tasks must be comparable for the result to be meaningful.",
    "questions": [
      {
        "question": "What changed about the CV workshop?",
        "options": [
          "The room",
          "The start time",
          "The booking deadline",
          "The day"
        ],
        "correct": 0
      },
      {
        "question": "What does the academic text warn against?",
        "options": [
          "Assuming all memory tasks benefit equally",
          "Measuring performance",
          "Considering time of day",
          "Comparing groups"
        ],
        "correct": 0
      },
      {
        "question": "What should an unbooked student do?",
        "options": [
          "Arrive without booking",
          "Email before Wednesday noon",
          "Wait until Friday",
          "Bring no CV"
        ],
        "correct": 1
      },
      {
        "question": "Why compare sleeping and waking groups?",
        "options": [
          "To separate sleep effects from repetition",
          "To eliminate memory tasks",
          "To change the workshop room",
          "To avoid comparable tasks"
        ],
        "correct": 0
      }
    ],
    "task": "Mini-mock: read and answer in 8 minutes; listen once. Build: “could you / confirm / whether / is available / Room Twelve”. Email (7 minutes): request a place at the CV workshop, explain why it helps and ask what to bring. Discussion (10 minutes, 100+ words): Should students prioritise sleep over late-night revision? Repeat the assistant’s sentences without the transcript. Give two 45-second interview answers about your study routine.",
    "model": "Could you confirm whether Room Twelve is available? The workshop room changed, not the time. The memory study needs comparable tasks and a waking comparison group. Productive tasks should be reviewed against official criteria, not converted from these four answers to a TOEFL score.",
    "criteria": [
      "Practise every current TOEFL task family",
      "Follow practical-text details and talk purpose",
      "Produce independent writing and spoken responses",
      "Keep fixed-drill accuracy separate from official scaled scores"
    ]
  },
  {
    "week": 6,
    "skill": "Reading",
    "exam": "Both",
    "title": "Final review — paraphrase, inference and precision",
    "teach": "Paraphrase preserves meaning; it does not replace words mechanically. Scope words such as some, most, only and may often distinguish a correct answer from a distractor. Review a conclusion against the strength of the evidence. Precision helps both IELTS and TOEFL.",
    "text": "A study of 120 adult learners compared two revision methods over four weeks. One group reread notes, while the other answered short practice questions and received feedback. Both groups spent the same scheduled time studying. At the end, the practice-question group performed better on a delayed test of the taught material.\n\nThe authors caution that the study involved one subject and a limited sample. It does not prove that rereading is useless or that practice questions are always the best method for every learner. They suggest that active retrieval with feedback may improve retention in similar settings. Future studies should examine other subjects and longer periods. The report does not state whether either group enjoyed its method more.",
    "questions": [
      {
        "question": "Which paraphrase preserves the main finding?",
        "options": [
          "Practice with feedback improved delayed performance in this study.",
          "Rereading never helps anyone.",
          "Every learner prefers quizzes.",
          "Longer study time caused the result."
        ],
        "correct": 0
      },
      {
        "question": "Both groups had equal scheduled study time.",
        "options": [
          "True",
          "False",
          "Not Given"
        ],
        "correct": 0
      },
      {
        "question": "The practice group enjoyed its method more.",
        "options": [
          "True",
          "False",
          "Not Given"
        ],
        "correct": 2
      },
      {
        "question": "Which conclusion is supported?",
        "options": [
          "Results may be relevant to similar learning settings.",
          "The method is best for every subject.",
          "Feedback can be removed without effect.",
          "All adults learn identically."
        ],
        "correct": 0
      }
    ],
    "task": "In 10 minutes, justify each answer with evidence. Rewrite three overstatements: “Quizzes always work”; “Rereading is useless”; “All learners prefer retrieval”. Add appropriate scope words and identify what more evidence would be needed.",
    "model": "Practice questions with feedback may improve retention in settings similar to the study. The study does not establish that rereading has no value. Learner preference was not reported. Stronger claims require broader samples and different subjects.",
    "criteria": [
      "Preserve meaning in paraphrase",
      "Check scope and certainty",
      "Separate reported findings from unsupported conclusions",
      "Explain why distractors fail"
    ]
  },
  {
    "week": 6,
    "skill": "Speaking",
    "exam": "Both",
    "title": "Final teacher conference — response portfolio",
    "teach": "Bring your actual writing and recordings to the review. IELTS feedback should address its four Writing or Speaking criteria; TOEFL feedback should use the current task rubrics. A course completion record is not an official IELTS or TOEFL qualification. Agree on readiness from a full sample and teacher review, not this lesson’s MCQ percentage.",
    "text": "Learner: My reading accuracy has improved, but I still lose marks when a statement includes “only”.\nTeacher: Your error log identifies that clearly. What about your writing?\nLearner: My arguments are more developed, although I sometimes repeat connectors. I brought my first and revised essays.\nTeacher: Good. We can compare task response, organisation, vocabulary and grammar. For speaking, let’s review your first recording and your latest one on the same topic.\nLearner: I pause less now, but some word endings are unclear.\nTeacher: Then your final plan should include short pronunciation drills as well as a timed speaking rehearsal. Before booking, check your target institution’s requirements and complete an official sample. We should not turn this classroom quiz into an official score prediction.",
    "questions": [
      {
        "question": "What makes the portfolio useful?",
        "options": [
          "It contains only claimed improvements",
          "It includes first and revised responses",
          "It replaces an official test score",
          "It guarantees admission"
        ],
        "correct": 1
      },
      {
        "question": "Which issue still needs reading practice?",
        "options": [
          "Scope words such as “only”",
          "Learning the alphabet only",
          "Ignoring evidence",
          "All dates"
        ],
        "correct": 0
      },
      {
        "question": "Which speaking priority is identified?",
        "options": [
          "Unclear word endings",
          "Speaking only in writing",
          "Memorising all model answers",
          "Avoiding every pause"
        ],
        "correct": 0
      },
      {
        "question": "What should inform booking readiness?",
        "options": [
          "Only this MCQ percentage",
          "Official sample practice, teacher review and institution requirements",
          "A course badge alone",
          "A friend’s guaranteed score"
        ],
        "correct": 1
      }
    ],
    "task": "Present two writing responses and two speaking recordings to your teacher. Explain one improvement and one remaining weakness in each skill. Ask for feedback against your selected exam’s current criteria. Write a final seven-day plan and confirm target section requirements.",
    "model": "My essays now give more relevant examples, but I need to vary connectors accurately. My speaking is more fluent, but I will practise final consonants. My last week will combine targeted drills with one official full-length rehearsal and teacher review.",
    "criteria": [
      "Provide real evidence of progress",
      "Identify remaining priorities honestly",
      "Use the correct exam-specific criteria",
      "Separate course completion from external certification"
    ]
  },
  {
    "week": 6,
    "skill": "Exam Overview & Strategy",
    "exam": "Both",
    "title": "Six-week completion — independent readiness plan",
    "teach": "Finish with an evidence-based readiness decision. IELTS scores remain bands; TOEFL 2026 scores use the current 1–6 scale with a transitional comparable overall 0–120 score. Admission requirements differ. This six-week course builds exam skills but cannot guarantee a score or replace official testing.",
    "text": "At the end of six weeks, Karim reviews his portfolio. He has completed timed reading and listening sections, two full writing rehearsals and several speaking recordings. His objective-task accuracy is improving, but his teacher still identifies weak development in longer answers. Karim decides to continue focused practice rather than book a test only because the course has ended.\n\nHe checks the official provider’s latest task formats and his university’s section minimums. His plan includes an official full-length rehearsal, a feedback appointment and a short daily error-log review. He keeps sleep and travel arrangements realistic. A course can help organise preparation, but readiness depends on consistent performance across all four skills and on the score requirements of the intended institution.",
    "questions": [
      {
        "question": "Why does Karim continue practising?",
        "options": [
          "The course has no end date",
          "Longer answers still need development",
          "Only reading is tested",
          "All practice scores are official"
        ],
        "correct": 1
      },
      {
        "question": "Which action supports a realistic readiness decision?",
        "options": [
          "Checking section requirements and a full rehearsal",
          "Using one short quiz as a guaranteed band",
          "Ignoring teacher feedback",
          "Booking because six weeks passed"
        ],
        "correct": 0
      },
      {
        "question": "What does course completion certify here?",
        "options": [
          "An official IELTS band",
          "A TOEFL score report",
          "Completion of club preparation, not an external exam score",
          "Automatic university admission"
        ],
        "correct": 2
      },
      {
        "question": "Which skills must preparation address?",
        "options": [
          "Reading only",
          "Writing and grammar only",
          "Listening and speaking only",
          "Reading, listening, writing and speaking"
        ],
        "correct": 3
      }
    ],
    "task": "Final checklist: complete an official full-length sample for your chosen exam; obtain teacher feedback on writing and speaking; identify remaining errors; confirm your target scores and booking requirements. Write a seven-day plan with one action for each of the four skills. Save your portfolio for continued practice.",
    "model": "Reading: review scope-word mistakes. Listening: practise corrected numbers and lecture structure. Writing: develop one argument with precise support. Speaking: record a timed response and check endings. Readiness remains a judgement based on evidence, not a promised score.",
    "criteria": [
      "Confirm preparation in all four skills",
      "Use official current-format samples",
      "Review productive skills with a teacher",
      "Make a realistic next-step decision"
    ]
  }
];

const academicWords = [
  ["evidence", "information supporting a conclusion", "دليل", "The conclusion must be supported by evidence."],
  ["infer", "reach a conclusion from available evidence", "يستنتج", "We can infer that maintenance matters."],
  ["qualify", "limit how widely or certainly a claim applies", "يقيّد", "Qualify the claim with ‘in some cases’."],
  ["contrast", "show an important difference", "يقارن الاختلاف", "Contrast the two viewpoints clearly."],
  ["coherent", "logically connected and easy to follow", "مترابط", "A coherent answer develops one central idea."],
  ["revise", "improve a response after reviewing it", "يراجع", "Revise the paragraph using teacher feedback."],
  ["allocate", "set aside time or resources for a purpose", "يخصص", "Allocate time to your weakest skill."],
  ["relevant", "directly connected with the question", "ذو صلة", "Give a relevant example."],
  ["interpret", "explain the meaning of information", "يفسر", "Interpret the data without inventing causes."],
  ["criterion", "a standard used to judge performance", "معيار", "Task response is an assessment criterion."],
] as const;

export function getExamPrepUnit(lessonNumber: number) {
  return examPrepUnits[lessonNumber - 1];
}

export const sixWeekExamLessons: Record<string, LessonData> = Object.fromEntries(
  examPrepUnits.map((unit, index) => {
    const lessonNumber = index + 1;
    const vocabulary = academicWords.map(([word, meaning, arabic, example]) => ({ word, meaning, arabic, example, emoji: "" }));
    // Each task check retains its original passage; the dedicated practice view presents them together.
    const contextualQuestions = unit.questions.map(q => ({ ...q, question: `${unit.text}\n\n${q.question}` }));
    const vocabExercises = vocabulary.map((word, i) => {
      const options = [word.meaning, ...vocabulary.filter(v => v.word !== word.word).slice(0, 3).map(v => v.meaning)];
      const shift = (lessonNumber + i) % options.length;
      const shuffled = [...options.slice(shift), ...options.slice(0, shift)];
      return { question: `In academic English, what does “${word.word}” mean?`, options: shuffled, correct: shuffled.indexOf(word.meaning) };
    });
    const lesson: LessonData = {
      levelId: "exam-prep-six-week", levelLabel: `IELTS & TOEFL · Week ${unit.week}`, lessonNumber,
      title: unit.title, description: `${unit.exam} · ${unit.skill} · Week ${unit.week}. ${unit.teach}`,
      heroImage: examImage, vocabulary,
      dialogue: [{ speaker: "Task", text: unit.task }, { speaker: "Model / review", text: unit.model }],
      grammar: { title: "Exam focus & assessment", explanation: unit.teach, examples: unit.criteria.map(sentence => ({ sentence, note: "Review this criterion against your own response." })) },
      vocabExercises, conversationExercises: contextualQuestions,
      grammarExercises: vocabExercises.slice(0, 4), examQuestions: contextualQuestions,
      homeworkQuestions: contextualQuestions,
      reading: { title: unit.title, text: unit.text, questions: contextualQuestions },
      listening: { transcript: unit.text, questions: contextualQuestions },
      writingPrompt: unit.task, speakingPrompt: unit.task,
    };
    return [`exam-prep-six-week-${lessonNumber}`, lesson];
  }),
);

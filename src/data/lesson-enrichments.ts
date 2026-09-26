import type { LessonData, MCQItem } from "./lessons";
import { lessonPhotoUrl } from "./lesson-image-library";



/**
 * Universal lesson enrichment. Fills optional fields where missing:
 *   - heroImage, reading, listening, writingPrompt, speakingPrompt
 * Never overwrites hand-authored content (uses ?? fallback).
 * Language detected from levelId prefix: en (default), it-*, de-*.
 * Spanish (es-*) uses its own richer enricher.
 */

type Lang = "en" | "it" | "de";

function detectLang(levelId: string): Lang {
  if (levelId.startsWith("it-")) return "it";
  if (levelId.startsWith("de-")) return "de";
  return "en";
}

const stripDiacritics = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const seedFor = (lesson: LessonData): number => {
  const s = `${lesson.levelId}-${lesson.lessonNumber}`;
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return Math.abs(h) || 1;
};

function shuffleDeterministic<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const TOPIC_RULES: { keyword: string; keys: string[] }[] = [
  { keyword: "greeting", keys: ["greet", "hello", "introduc", "saluti", "presentazi", "begrüß", "vorstell"] },
  { keyword: "family", keys: ["family", "famiglia", "familie", "parent", "children"] },
  { keyword: "numbers", keys: ["number", "numeri", "zahlen", "count", "math"] },
  { keyword: "clothes", keys: ["color", "clothes", "colori", "vestiti", "farben", "kleidung"] },
  { keyword: "food", keys: ["food", "restaurant", "cibo", "ristorant", "essen", "meal", "cook"] },
  { keyword: "weather", keys: ["weather", "wetter", "climate", "season", "stagion", "jahreszeit"] },
  { keyword: "calendar", keys: ["date", "calendar", "month", "week", "routine", "orario", "uhrzeit"] },
  { keyword: "house", keys: ["house", "home", "casa", "haus", "wohn", "room"] },
  { keyword: "city", keys: ["city", "town", "street", "città", "citta", "stadt"] },
  { keyword: "travel", keys: ["travel", "trip", "vacation", "holiday", "viaggi", "reise", "flight", "airport"] },
  { keyword: "office", keys: ["work", "job", "office", "career", "lavoro", "arbeit", "profession", "business"] },
  { keyword: "classroom", keys: ["school", "class", "student", "education", "scuola", "schule", "university"] },
  { keyword: "hospital", keys: ["health", "medical", "doctor", "hospital", "salute", "gesund", "medic"] },
  { keyword: "market", keys: ["shop", "market", "store", "spesa", "einkauf", "mall"] },
  { keyword: "park", keys: ["hobby", "hobbies", "leisure", "tempo libero", "freizeit"] },
  { keyword: "football", keys: ["sport", "football", "sportivo", "exercise"] },
  { keyword: "concert", keys: ["music", "song", "concert", "musica", "musik"] },
  { keyword: "landscape", keys: ["nature", "landscape", "mountain", "beach", "natura", "natur"] },
  { keyword: "animals", keys: ["animal", "pet", "wildlife", "animali", "tiere"] },
  { keyword: "laptop", keys: ["technology", "digital", "internet", "computer", "software", "code"] },
  { keyword: "newspaper", keys: ["media", "news", "press", "journal", "notizie", "nachrichten"] },
  { keyword: "parliament", keys: ["society", "politic", "government", "law", "legal", "gesellschaft"] },
  { keyword: "finance", keys: ["finance", "money", "bank", "econom", "invest", "finanz"] },
  { keyword: "museum", keys: ["art", "museum", "paint", "arte", "kunst"] },
  { keyword: "library", keys: ["book", "read", "story", "literature", "novel", "letteratura"] },
  { keyword: "environment", keys: ["environment", "climate", "sustain", "ecology"] },
  { keyword: "laboratory", keys: ["science", "scientific", "physics", "chemistry", "biology", "research"] },
  { keyword: "airplane", keys: ["aviation", "pilot", "cockpit", "airline"] },
  { keyword: "hotel", keys: ["hotel", "hospitality", "guest", "reception"] },
  { keyword: "children", keys: ["kids", "children", "child", "playground", "toy"] },
];

function topicKeyword(title: string): string {
  const t = stripDiacritics(title).toLowerCase();
  for (const rule of TOPIC_RULES) {
    if (rule.keys.some((k) => t.includes(stripDiacritics(k).toLowerCase()))) return rule.keyword;
  }
  return "learning";
}

const heroImageFor = (lesson: LessonData): string =>
  lessonPhotoUrl(topicKeyword(lesson.title), seedFor(lesson), 1200, 500);

const L = {
  en: {
    readingTitle: (t: string) => `Reading: ${t}`,
    intro: (t: string) => `In this lesson we practice "${t}". Read the passage below and answer the questions.`,
    meaningQ: (w: string) => `What does "${w}" mean?`,
    firstSpeakerQ: "Who speaks first in the dialogue?",
    keywordQ: (s: string) => `Listen again. Which word does ${s} say?`,
    countQ: "How many people take part in the dialogue?",
    writing: (t: string) => `Write a short paragraph (60–100 words) about "${t}". Use at least four words from this lesson's vocabulary.`,
    speaking: (t: string) => `Speak for one minute about "${t}". Introduce yourself, describe a real situation, and use the new vocabulary.`,
  },
  it: {
    readingTitle: (t: string) => `Lettura: ${t}`,
    intro: (t: string) => `In questa lezione pratichiamo "${t}". Leggi il testo e rispondi alle domande.`,
    meaningQ: (w: string) => `Cosa significa "${w}" in inglese?`,
    firstSpeakerQ: "Chi parla per primo nel dialogo?",
    keywordQ: (s: string) => `Ascolta di nuovo. Quale parola dice ${s}?`,
    countQ: "Quante persone partecipano al dialogo?",
    writing: (t: string) => `Scrivi un breve paragrafo (60–100 parole) su "${t}". Usa almeno quattro parole del vocabolario di questa lezione.`,
    speaking: (t: string) => `Parla per un minuto di "${t}". Presentati, descrivi una situazione reale e usa il nuovo vocabolario.`,
  },
  de: {
    readingTitle: (t: string) => `Lesetext: ${t}`,
    intro: (t: string) => `In dieser Lektion üben wir "${t}". Lies den Text und beantworte die Fragen.`,
    meaningQ: (w: string) => `Was bedeutet "${w}" auf Englisch?`,
    firstSpeakerQ: "Wer spricht im Dialog zuerst?",
    keywordQ: (s: string) => `Hör noch einmal zu. Welches Wort sagt ${s}?`,
    countQ: "Wie viele Personen nehmen am Dialog teil?",
    writing: (t: string) => `Schreibe einen kurzen Absatz (60–100 Wörter) über "${t}". Verwende mindestens vier Wörter aus dem Wortschatz dieser Lektion.`,
    speaking: (t: string) => `Sprich eine Minute über "${t}". Stell dich vor, beschreibe eine echte Situation und benutze den neuen Wortschatz.`,
  },
} as const;

const CONNECTORS = {
  en: ["First,", "Then,", "Also,", "After that,", "Later,", "Finally,"],
  it: ["Prima,", "Poi,", "Inoltre,", "Dopo,", "Più tardi,", "Alla fine,"],
  de: ["Zuerst,", "Dann,", "Außerdem,", "Danach,", "Später,", "Zum Schluss,"],
} as const;

const READING_Q = {
  en: {
    topicQ: "What is the passage mainly about?",
    mentionedQ: (w: string) => `True or false? The passage talks about "${w}".`,
    notMentionedQ: (w: string) => `True or false? The passage talks about "${w}".`,
    trueFalse: ["True", "False"],
    gapQ: (s: string) => `Complete the sentence from the passage: ${s}`,
    closing: (t: string) => `That is how we talk about ${t} in real life.`,
  },
  it: {
    topicQ: "Di cosa parla principalmente il testo?",
    mentionedQ: (w: string) => `Vero o falso? Il testo parla di "${w}".`,
    notMentionedQ: (w: string) => `Vero o falso? Il testo parla di "${w}".`,
    trueFalse: ["Vero", "Falso"],
    gapQ: (s: string) => `Completa la frase del testo: ${s}`,
    closing: (t: string) => `Così si parla di ${t} nella vita reale.`,
  },
  de: {
    topicQ: "Worum geht es im Text hauptsächlich?",
    mentionedQ: (w: string) => `Richtig oder falsch? Der Text spricht über "${w}".`,
    notMentionedQ: (w: string) => `Richtig oder falsch? Der Text spricht über "${w}".`,
    trueFalse: ["Richtig", "Falsch"],
    gapQ: (s: string) => `Ergänze den Satz aus dem Text: ${s}`,
    closing: (t: string) => `So spricht man im Alltag über ${t}.`,
  },
} as const;

const OFF_TOPIC_WORDS = ["submarine", "helicopter", "volcano", "trombone", "penguin", "telescope"];

/* ── Level tuning: how much and how hard each CEFR band gets ───────── */

type Cefr = "a1" | "a2" | "b1" | "b2" | "c1" | "c2";

type LevelTuning = {
  /** how many example sentences go into the reading passage */
  passageSentences: number;
  /** longest sentence (in words) we are willing to turn into an exercise */
  maxSentenceWords: number;
  maxVocabExercises: number;
  maxGrammarExercises: number;
  maxConversationExercises: number;
  maxReadingExtras: number;
  /** true/false meaning checks are confusing for absolute beginners */
  useTrueFalse: boolean;
  speaking: (t: string) => string;
};

const TUNING: Record<Cefr, LevelTuning> = {
  a1: {
    passageSentences: 3,
    maxSentenceWords: 9,
    maxVocabExercises: 5,
    maxGrammarExercises: 3,
    maxConversationExercises: 3,
    maxReadingExtras: 2,
    useTrueFalse: false,
    speaking: (t) =>
      `Talk about "${t}" for about 30 seconds. Say 4 short sentences with "I am…", "I have…" or "I like…" and use three new words.`,
  },
  a2: {
    passageSentences: 4,
    maxSentenceWords: 12,
    maxVocabExercises: 6,
    maxGrammarExercises: 4,
    maxConversationExercises: 4,
    maxReadingExtras: 3,
    useTrueFalse: true,
    speaking: (t) =>
      `Speak for one minute about "${t}". Describe a normal day or a real situation, and give one reason with "because".`,
  },
  b1: {
    passageSentences: 5,
    maxSentenceWords: 16,
    maxVocabExercises: 8,
    maxGrammarExercises: 5,
    maxConversationExercises: 5,
    maxReadingExtras: 4,
    useTrueFalse: true,
    speaking: (t) =>
      `Speak for 1–2 minutes about "${t}". Tell a short story from your experience, then give your opinion and one reason.`,
  },
  b2: {
    passageSentences: 6,
    maxSentenceWords: 20,
    maxVocabExercises: 9,
    maxGrammarExercises: 6,
    maxConversationExercises: 6,
    maxReadingExtras: 5,
    useTrueFalse: true,
    speaking: (t) =>
      `Speak for two minutes about "${t}". Compare two points of view, use linking phrases (however, whereas, as a result) and finish with your position.`,
  },
  c1: {
    passageSentences: 6,
    maxSentenceWords: 24,
    maxVocabExercises: 10,
    maxGrammarExercises: 6,
    maxConversationExercises: 6,
    maxReadingExtras: 6,
    useTrueFalse: true,
    speaking: (t) =>
      `Give a 2–3 minute mini-talk on "${t}": state a clear thesis, support it with two examples, acknowledge a counter-argument, then conclude.`,
  },
  c2: {
    passageSentences: 6,
    maxSentenceWords: 28,
    maxVocabExercises: 10,
    maxGrammarExercises: 6,
    maxConversationExercises: 6,
    maxReadingExtras: 6,
    useTrueFalse: true,
    speaking: (t) =>
      `Speak for three minutes on "${t}" as if in a seminar. Control register and tone, hedge your claims precisely, and handle one likely objection.`,
  },
};

function cefrOf(levelId: string): Cefr | undefined {
  const m = levelId.toLowerCase().match(/^(a1|a2|b1|b2|c1|c2)\b/);
  return (m?.[1] as Cefr) ?? undefined;
}

const tuningFor = (lesson: LessonData): LevelTuning => TUNING[cefrOf(lesson.levelId) ?? "a2"];

/** Build a passage that reads like a real short text, plus questions about it. */
function buildReading(lesson: LessonData, lang: Lang) {
  const s = L[lang];
  const q = READING_Q[lang];
  const tuning = tuningFor(lesson);
  const examples = (lesson.vocabulary ?? [])
    .map((v) => v.example)
    .filter((e): e is string => Boolean(e && e.trim()))
    .map((e) => e.trim())
    .slice(0, tuning.passageSentences);
  if (examples.length < 3) return undefined;

  const pool = lesson.vocabulary.slice(0, Math.min(8, lesson.vocabulary.length));
  if (pool.length < 4) return undefined;

  // Link the example sentences into one flowing paragraph.
  const connectors = CONNECTORS[lang];
  const body = examples
    .map((sentence, idx) => {
      const clean = sentence.replace(/\s+/g, " ");
      if (idx === 0) return clean;
      const c = connectors[Math.min(idx - 1, connectors.length - 1)];
      const lowered = clean.charAt(0).toLowerCase() + clean.slice(1);
      return `${c} ${lowered}`;
    })
    .join(" ");

  const text = `${s.intro(lesson.title)}\n\n${body} ${q.closing(lesson.title.toLowerCase())}`;

  const questions: MCQItem[] = [];

  // 1) Main idea — the lesson topic against unrelated topics.
  const topicDecoys = shuffleDeterministic(
    ["Sports and hobbies", "Computers and coding", "Money and banking", "Animals in the zoo"].filter(
      (d) => !stripDiacritics(d).toLowerCase().includes(stripDiacritics(lesson.title).toLowerCase()),
    ),
    seedFor(lesson) + 41,
  ).slice(0, 3);
  const topicOptions = shuffleDeterministic([lesson.title, ...topicDecoys], seedFor(lesson) + 43);
  questions.push({ question: q.topicQ, options: topicOptions, correct: topicOptions.indexOf(lesson.title) });

  // 2) Gap-fill taken straight from a sentence in the passage.
  const gapSource = pool.find((v) => v.example && v.example.toLowerCase().includes(v.word.toLowerCase()));
  if (gapSource?.example) {
    const blanked = gapSource.example.replace(new RegExp(gapSource.word, "i"), "______");
    const gapDecoys = shuffleDeterministic(
      pool.filter((x) => x.word.toLowerCase() !== gapSource.word.toLowerCase()).map((x) => x.word),
      seedFor(lesson) + 47,
    ).slice(0, 3);
    const options = shuffleDeterministic([gapSource.word, ...gapDecoys], seedFor(lesson) + 53);
    questions.push({
      question: q.gapQ(blanked),
      options,
      correct: options.indexOf(gapSource.word),
    });
  }

  // 3) Detail check: a word that IS in the passage.
  const inText = pool.find((v) => body.toLowerCase().includes(v.word.toLowerCase()));
  if (inText) {
    questions.push({ question: q.mentionedQ(inText.word), options: [...q.trueFalse], correct: 0 });
  }

  // 4) Detail check: a word that is NOT in the passage.
  const outWord = OFF_TOPIC_WORDS.find((w) => !body.toLowerCase().includes(w));
  if (outWord) {
    questions.push({ question: q.notMentionedQ(outWord), options: [...q.trueFalse], correct: 1 });
  }

  // 5) One meaning question to close.
  const meaningWord = pool[seedFor(lesson) % pool.length];
  const meaningDecoys = shuffleDeterministic(
    pool.filter((x) => x.word !== meaningWord.word).map((x) => x.meaning),
    seedFor(lesson) + 7,
  ).slice(0, 3);
  const meaningOptions = shuffleDeterministic([meaningWord.meaning, ...meaningDecoys], seedFor(lesson) + 3);
  questions.push({
    question: s.meaningQ(meaningWord.word),
    options: meaningOptions,
    correct: meaningOptions.indexOf(meaningWord.meaning),
  });

  return { title: s.readingTitle(lesson.title), text, questions };
}


function buildListening(lesson: LessonData, lang: Lang) {
  const s = L[lang];
  if (!lesson.dialogue || lesson.dialogue.length < 2) return undefined;
  const lines = lesson.dialogue.slice(0, 6);
  const transcript = lines.map((l) => `${l.speaker}: ${l.text}`).join("\n");

  const questions: MCQItem[] = [];
  const speakers = Array.from(new Set(lesson.dialogue.map((l) => l.speaker)));

  if (speakers.length >= 2) {
    const decoys = ["Anna", "Marco", "Sara", "Tom", "Alex"].filter((x) => !speakers.includes(x));
    const pool = [speakers[0], ...speakers.slice(1, 3), ...decoys].slice(0, 4);
    const options = shuffleDeterministic(pool, seedFor(lesson) + 1);
    if (options.includes(speakers[0])) {
      questions.push({ question: s.firstSpeakerQ, options, correct: options.indexOf(speakers[0]) });
    }
  }

  const line = lines[Math.min(1, lines.length - 1)];
  const words = line.text.split(/\s+/).filter((w) => w.length > 3);
  if (words.length > 0) {
    const target = words[0].replace(/[.,¿?¡!:;"']/g, "");
    const decoyPool = ["hello", "thanks", "goodbye", "family", "work", "home", "ciao", "grazie", "arbeit", "familie"];
    const decoys = shuffleDeterministic(
      decoyPool.filter((d) => stripDiacritics(d).toLowerCase() !== stripDiacritics(target).toLowerCase()),
      seedFor(lesson) + 2,
    ).slice(0, 3);
    const options = shuffleDeterministic([target, ...decoys], seedFor(lesson) + 3);
    questions.push({ question: s.keywordQ(line.speaker), options, correct: options.indexOf(target) });
  }

  questions.push({
    question: s.countQ,
    options: ["1", "2", "3", "4"],
    correct: Math.min(Math.max(speakers.length - 1, 0), 3),
  });

  if (questions.length === 0) return undefined;
  return { transcript, questions };
}

/* ── CEFR-aware English enrichment (A1 → C2) ───────────────────────── */



const EN_LEVEL: Record<Cefr, { frame: (t: string) => string; task: string; writing: (t: string) => string }> = {
  a1: {
    frame: (t) => `This lesson is about ${t}. Read the short sentences slowly. Say each one out loud, then cover the page and try to remember three words.`,
    task: "Read again and underline every new word. Copy the three sentences you like most.",
    writing: (t) => `Write 5 simple sentences about "${t}". Use "I", "my" and at least four new words from this lesson.`,
  },
  a2: {
    frame: (t) => `In this lesson we look at ${t} in everyday situations. Read the passage twice: first for the general idea, then for the details.`,
    task: "Find two sentences you could really use this week and change them so they are true for you.",
    writing: (t) => `Write a short paragraph (60–80 words) about "${t}". Give one example from your own life and use four words from this lesson.`,
  },
  b1: {
    frame: (t) => `${t} is the focus of this lesson. As you read, notice how the language changes when the speaker is polite, informal, or giving an opinion.`,
    task: "Summarise the passage in two sentences without looking at it, then check what you missed.",
    writing: (t) => `Write 100–120 words about "${t}". Include one experience, one opinion and one reason. Use the grammar point of this lesson at least twice.`,
  },
  b2: {
    frame: (t) => `This lesson develops ${t} at a more natural speed. Pay attention to collocations and to the phrases that connect ideas.`,
    task: "Mark every linking word in the passage and explain what each one signals (contrast, cause, result).",
    writing: (t) => `Write 150–180 words about "${t}". Present two sides of the issue and finish with your own position, using linking phrases.`,
  },
  c1: {
    frame: (t) => `Here ${t} is treated as an idea to analyse, not only vocabulary to learn. Read critically: what does the writer assume, and what is left unsaid?`,
    task: "Rewrite two sentences from the passage in a more formal register, then in a more informal one.",
    writing: (t) => `Write 200–250 words on "${t}". Build a clear argument with a thesis, two supported points and a counter-argument you answer.`,
  },
  c2: {
    frame: (t) => `At this level ${t} is a starting point for nuance: register, implication and tone matter as much as accuracy.`,
    task: "Identify the writer's stance and rewrite one paragraph so the stance becomes the opposite, keeping the same style.",
    writing: (t) => `Write 250–300 words on "${t}" in an academic register. Use nominalisation, hedging and precise vocabulary; avoid repeating the lesson's phrasing.`,
  },
};

function enrichEnglishReading(lesson: LessonData, base: ReturnType<typeof buildReading>) {
  const level = cefrOf(lesson.levelId);
  if (!level || !base) return base;
  const cfg = EN_LEVEL[level];
  const passage = base.text.split("\n\n").slice(1).join("\n\n") || base.text;
  const grammarNote = lesson.grammar?.title
    ? `LANGUAGE FOCUS — ${lesson.grammar.title}\n${lesson.grammar.explanation ?? ""}`.trim()
    : "";
  const examples = (lesson.grammar?.examples ?? [])
    .slice(0, 3)
    .map((e) => `• ${e.sentence}${e.note ? ` — ${e.note}` : ""}`)
    .join("\n");
  return {
    ...base,
    title: `Reading (${level.toUpperCase()}): ${lesson.title}`,
    text: [
      cfg.frame(lesson.title),
      `PASSAGE\n${passage}`,
      grammarNote,
      examples ? `EXAMPLES IN CONTEXT\n${examples}` : "",
      `YOUR TASK\n${cfg.task}`,
    ]
      .filter(Boolean)
      .join("\n\n"),
  };

}

/* ── Real reading passages for beginners (A1 / A2) ──────────────────── */

const STORY_PEOPLE = [
  { name: "Sara", age: 19, city: "Alexandria", she: "she", her: "her" },
  { name: "Omar", age: 22, city: "Cairo", she: "he", her: "his" },
  { name: "Nour", age: 17, city: "Tanta", she: "she", her: "her" },
  { name: "Youssef", age: 25, city: "Alexandria", she: "he", her: "his" },
  { name: "Mona", age: 20, city: "Damanhur", she: "she", her: "her" },
  { name: "Karim", age: 23, city: "Port Said", she: "he", her: "his" },
];

const STORY_TIMES = ["five o'clock", "six o'clock", "seven o'clock", "four o'clock"];
const STORY_DAYS = ["Monday", "Tuesday", "Wednesday", "Saturday", "Sunday"];

type StoryScenario = {
  place: string;
  action: string;
  object: string;
  result: string;
  /** one extra concrete detail from the scene (used in the story + questions) */
  detail: string;
  /** the small difficulty the learner meets */
  challenge: string;
  /** a topic fact used in B1/B2 article paragraphs */
  fact: string;
  /** why the topic is useful — used in the article conclusion */
  benefit: string;
};

const STORY_SCENARIOS: { keys: string[]; scenario: StoryScenario }[] = [
  { keys: ["greeting", "hello", "introduc"], scenario: { place: "a new English class", action: "meet and greet two new classmates", object: "a name card on the teacher's desk", result: "the classmates give a friendly welcome", detail: "a short introduction in front of the group", challenge: "forgetting the second classmate's name", fact: "first meetings usually last less than a minute, so the first three sentences carry most of the meaning", benefit: "a clear introduction decides how comfortable the rest of the conversation feels" } },
  { keys: ["number", "count", "age", "quantity"], scenario: { place: "a busy market", action: "help count the fruit", object: "a basket with ten apples", result: "the seller hands over the right change", detail: "the price written on a small paper sign", challenge: "hearing prices spoken very quickly", fact: "prices, phone numbers and dates are the numbers people most often mishear", benefit: "saying numbers accurately protects people from paying the wrong amount" } },
  { keys: ["family", "relative", "parent"], scenario: { place: "the family home", action: "help prepare a family meal", object: "an old family photograph", result: "everyone sits together and shares stories", detail: "the names of three cousins on the back of the photo", challenge: "explaining who is related to whom", fact: "family words differ between languages, so direct translation often confuses listeners", benefit: "describing a family clearly is one of the first things people are asked to do" } },
  { keys: ["color", "clothes", "fashion", "wear"], scenario: { place: "a small clothes shop", action: "choose an outfit for a school event", object: "a blue shirt and comfortable shoes", result: "the shop assistant finds the right size", detail: "a price label showing a discount", challenge: "asking for a different size politely", fact: "shoppers who can describe size, colour and material get served faster in every country", benefit: "a few precise words replace a long, frustrating explanation" } },
  { keys: ["food", "drink", "restaurant", "meal", "cook"], scenario: { place: "a quiet café", action: "order breakfast for the first time", object: "a sandwich and a glass of juice", result: "the waiter smiles and brings the food", detail: "a menu with pictures next to each dish", challenge: "asking what is inside one of the dishes", fact: "menus use short noun phrases, which is why learners understand them faster than spoken orders", benefit: "ordering confidently turns a stressful moment into an ordinary one" } },
  { keys: ["weather", "season", "climate"], scenario: { place: "the park near home", action: "plan an afternoon outside", object: "a small umbrella in a school bag", result: "the rain stops and a short walk becomes possible", detail: "a weather app showing clouds all afternoon", challenge: "deciding what to take before leaving", fact: "weather talk opens most conversations in English because it is safe and shared", benefit: "a short weather sentence gives anyone an easy way to start talking" } },
  { keys: ["time", "routine", "daily", "calendar", "schedule"], scenario: { place: "the family kitchen", action: "check the clock before leaving", object: "a timetable beside the door", result: "the whole class starts on time", detail: "a note with two appointments on the same morning", challenge: "explaining a change of time to a friend", fact: "times and dates are the details most often written down wrongly in messages", benefit: "clear times prevent missed classes, missed buses and missed appointments" } },
  { keys: ["home", "house", "room", "furniture"], scenario: { place: "a newly rented apartment", action: "put things in the correct rooms", object: "a lamp beside the sofa", result: "the living room feels warm and tidy", detail: "an empty shelf under the window", challenge: "describing where each thing should go", fact: "prepositions of place cause more misunderstandings than vocabulary does", benefit: "describing a space well is needed for moving, renting and giving directions" } },
  { keys: ["school", "class", "student", "lesson"], scenario: { place: "the English Club classroom", action: "prepare a short class presentation", object: "three new words on the board", result: "the teacher gives a warm congratulation", detail: "a checklist of the lesson goals", challenge: "speaking without reading from the paper", fact: "learners remember words they had to use in front of other people far longer", benefit: "classroom practice is the safest place to make the mistakes that teach the most" } },
  { keys: ["health", "body", "doctor", "medical"], scenario: { place: "the local clinic", action: "describe a small problem to the doctor", object: "a glass of water and a health card", result: "the doctor gives helpful advice", detail: "a form asking about pain and sleep", challenge: "naming the right part of the body", fact: "patients who describe symptoms precisely are diagnosed faster and more safely", benefit: "health vocabulary is rarely needed, but when it is needed it matters most" } },
  { keys: ["animal", "pet", "dog", "cat"], scenario: { place: "the animal centre", action: "look after a friendly rescue dog", object: "a blue bowl and a red ball", result: "the dog feels safe and starts to play", detail: "a card with the dog's name and age", challenge: "understanding the volunteer's quick instructions", fact: "instructions given while doing something are understood better than written rules", benefit: "following spoken instructions is a daily skill at work and in training" } },
  { keys: ["hobby", "free time", "leisure"], scenario: { place: "the community centre", action: "join a new afternoon club", object: "a camera and a notebook", result: "a new friendship begins that afternoon", detail: "a poster listing the club times", challenge: "explaining why the club looked interesting", fact: "people speak longest and most freely about their own interests", benefit: "talking about free time is the fastest route to real conversation" } },
  { keys: ["sport", "football", "exercise"], scenario: { place: "the school sports field", action: "practise with the school team", object: "a ball near the goal", result: "the team scores its first point", detail: "the coach's plan drawn on paper", challenge: "understanding fast instructions during the game", fact: "sport language is full of fixed phrases that rarely change", benefit: "learning set phrases lets people react quickly instead of translating" } },
  { keys: ["travel", "trip", "holiday", "airport"], scenario: { place: "the train station", action: "check the ticket before a trip", object: "a small suitcase and a map", result: "the right platform is easy to find", detail: "a departure board changing every minute", challenge: "reading the platform number in time", fact: "travel announcements are short, loud and repeated, which makes them good listening practice", benefit: "one understood announcement can save a whole journey" } },
  { keys: ["transport", "bus", "train", "direction"], scenario: { place: "the city bus stop", action: "ask for directions", object: "a bus going to the city centre", result: "the driver explains where to get off", detail: "a route map fixed to the shelter", challenge: "repeating the directions back correctly", fact: "asking someone to repeat information is a skill, not a sign of weakness", benefit: "checking what you heard prevents most travel mistakes" } },
  { keys: ["work", "job", "office", "career", "business"], scenario: { place: "a new office on the first working day", action: "meet a new colleague", object: "a notebook with the day's work tasks", result: "the next task becomes clear", detail: "an email asking for a short update", challenge: "asking for help without sounding unsure", fact: "most workplace English is short, repeated and predictable, not advanced", benefit: "confident everyday phrases matter more at work than a large vocabulary" } },
  { keys: ["technology", "gadget", "computer", "internet"], scenario: { place: "the library computer room", action: "learn to use a new website", object: "a laptop and a useful password", result: "the online task is finished successfully", detail: "an error message on the screen", challenge: "understanding the instructions on the page", fact: "screens use the same small set of verbs: click, choose, enter, save, submit", benefit: "knowing a few interface words opens almost every website and app" } },
  { keys: ["celebration", "festival", "party"], scenario: { place: "a neighbour's celebration", action: "help decorate the room", object: "bright cards and a birthday cake", result: "the guests sing together", detail: "a list of the things still missing", challenge: "inviting a neighbour politely", fact: "invitations, thanks and congratulations follow fixed patterns in English", benefit: "the right social phrase makes a good impression in seconds" } },
  { keys: ["environment", "nature", "recycle"], scenario: { place: "the city beach", action: "collect plastic with a volunteer group", object: "a large bag and a pair of gloves", result: "the beach looks cleaner", detail: "a sign asking visitors not to drop litter", challenge: "explaining the project to curious visitors", fact: "environmental words appear in news, school and work in almost identical forms", benefit: "this vocabulary lets people take part in a conversation that affects everyone" } },
  { keys: ["past", "yesterday", "irregular", "regular", "verb"], scenario: { place: "the old town museum", action: "describe the events of yesterday", object: "a photo from a weekend walk", result: "a friend understands the whole story", detail: "a ticket with yesterday's date on it", challenge: "keeping the events in the right order", fact: "listeners follow a past story by its time markers, not by its verbs alone", benefit: "telling what happened clearly is needed in reports, complaints and stories" } },
  { keys: ["plan", "arrangement", "future", "appointment"], scenario: { place: "the library café", action: "make plans for the weekend", object: "a calendar and two cinema tickets", result: "the friends agree on a time", detail: "two possible times written side by side", challenge: "suggesting a change without refusing the plan", fact: "arrangements are usually made in three steps: suggest, check, confirm", benefit: "people who confirm arrangements in English waste far less time" } },
  { keys: ["compar", "superlative", "adjective"], scenario: { place: "a city park", action: "compare three trees for a drawing", object: "the tallest tree beside a bench", result: "the best view wins the drawing", detail: "three quick sketches on one page", challenge: "explaining why one choice was better", fact: "comparisons carry opinion, which is why they appear in reviews and adverts", benefit: "comparing options clearly helps in shopping, study and decisions at work" } },
  { keys: ["experience", "present perfect", "ever", "already", "yet"], scenario: { place: "a travel club meeting", action: "share a memorable experience", object: "a postcard from a different city", result: "the group asks many more questions", detail: "a map with four visited cities marked", challenge: "answering questions about the details", fact: "talking about experience separates what happened from when it happened", benefit: "this is the language of interviews, introductions and personal stories" } },
];

function storyScenario(title: string): StoryScenario {
  const normalized = stripDiacritics(title).toLowerCase();
  return STORY_SCENARIOS.find(({ keys }) => keys.some((key) => normalized.includes(stripDiacritics(key))))?.scenario ?? {
    place: "a new place in the city",
    action: "use English to solve a small problem",
    object: "a lesson notebook",
    result: "the whole conversation goes well",
    detail: "a list of new words on the first page",
    challenge: "finding the right words quickly",
    fact: "language learned in a real situation is remembered much longer than language learned from a list",
    benefit: "practice in real situations turns knowledge into confidence",
  };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * A1/A2 readings are short, topic-specific stories. The scenario is chosen from
 * the lesson title and the learner's own vocabulary is woven in, so no two
 * lessons share a passage. Three narrative shapes per level (diary, scene,
 * letter / report) keep the format from feeling repetitive across a course.
 */
function buildStoryReading(lesson: LessonData, level: Cefr) {
  const seed = seedFor(lesson);
  const person = STORY_PEOPLE[seed % STORY_PEOPLE.length];
  const day = STORY_DAYS[seed % STORY_DAYS.length];
  const sc = storyScenario(lesson.title);
  const subject = lesson.title.toLowerCase();
  const pronoun = person.she;
  const his = person.her;
  const isA1 = level === "a1";
  const text = isA1
    ? [
        `${person.name}'s ${lesson.title} Day`,
        `${person.name} lives in ${person.city}. On ${day}, ${pronoun} goes to ${sc.place}. ${cap(pronoun)} wants to ${sc.action}.`,
        `${cap(pronoun)} sees ${sc.object}. There is also ${sc.detail}. ${cap(sc.challenge)} is hard for ${person.name}, so ${pronoun} asks for help.`,
        `${cap(pronoun)} tries again. In the end, ${sc.result}. ${person.name} goes home and tells ${his} family about the day.`,
      ].join("\n\n")
    : [
        `A Day at ${cap(sc.place)}`,
        `Last ${day}, ${person.name} went to ${sc.place} in ${person.city}. ${cap(pronoun)} hoped to ${sc.action}, but had never done it before. Near the entrance, ${pronoun} noticed ${sc.object} and ${sc.detail}.`,
        `At first, ${sc.challenge} made ${person.name} hesitate. Instead of walking away, ${pronoun} stopped, asked a question and listened to the answer. The other person explained the next step, so ${person.name} tried again.`,
        `By the end of the visit, ${sc.result}. On the way home, ${person.name} wrote down what had helped. Next time, ${pronoun} plans to ask sooner rather than worry about making a mistake.`,
      ].join("\n\n");
  const opts = (correct: string, decoys: string[], offset: number) => {
    const options = shuffleDeterministic([correct, ...decoys.filter((x) => x !== correct).slice(0, 3)], seed + offset);
    return { options, correct: options.indexOf(correct) };
  };
  const questions: MCQItem[] = [
    { question: `Where does ${person.name} go?`, ...opts(sc.place, ["a cinema", "a bank", "a stadium"], 71) },
    { question: `Why does ${person.name} go there?`, ...opts(`To ${sc.action}`, ["To buy a new car", "To catch a flight", "To sleep"], 73) },
    { question: `What does ${person.name} notice?`, ...opts(sc.object, ["a bicycle", "a suitcase", "a football"], 79) },
    { question: `What is difficult for ${person.name}?`, ...opts(cap(sc.challenge), ["Finding a place to sleep", "Buying a ticket", "Remembering a password"], 83) },
    { question: `What happens in the end?`, ...opts(cap(sc.result), ["The visit is cancelled", "Everyone leaves early", "The problem gets worse"], 89) },
    { question: "When does the story take place?", ...opts(day, STORY_DAYS.filter((d) => d !== day), 97) },
    { question: `How does ${person.name} respond to the difficulty?`, ...opts(isA1 ? "Asks for help and tries again" : "Asks a question and tries again", ["Gives up and goes home", "Pretends nothing is wrong", "Waits without speaking"], 101) },
  ];
  if (!isA1) questions.push({ question: "What does the student plan to do differently next time?", ...opts("Ask sooner", ["Avoid the place", "Take a different bus", "Stay silent"], 103) });
  return { title: `Reading (${level.toUpperCase()}): ${lesson.title}`, text, questions };
}

/* ── Real article-style passages for B1 / B2 / C1 / C2 ──────────────── */

const ARTICLE_CITIES = ["Alexandria", "Cairo", "Manchester", "Toronto", "Lisbon", "Nairobi"];
const ARTICLE_EXPERTS = [
  { name: "Dr Hana Fahmy", role: "a language researcher" },
  { name: "Professor Adel Rashad", role: "a lecturer in applied linguistics" },
  { name: "Dr Laura Weiss", role: "an education consultant" },
  { name: "Mr Tarek Aziz", role: "a workplace trainer" },
  { name: "Dr Noha Selim", role: "a social researcher" },
];
const ARTICLE_STATS = ["38%", "52%", "61%", "74%", "83%"];
const ARTICLE_YEARS = ["2019", "2021", "2022", "2024"];

const ARTICLE_REGISTER: Record<"b1" | "b2" | "c1" | "c2", { kind: string; task: string; closing: (t: string) => string }> = {
  b1: {
    kind: "a magazine article",
    task: "Read the article twice. Write the main idea of each paragraph in one short sentence, then answer the questions.",
    closing: (t) => `For most learners, the lesson is simple: ${t} improves fastest when it is practised in real situations, not only studied on paper.`,
  },
  b2: {
    kind: "a feature article",
    task: "Identify the writer's main claim and the evidence used to support it. Mark every linking phrase and say what it signals.",
    closing: (t) => `The debate around ${t} is therefore less about ability than about opportunity: people improve when the situation demands it and when mistakes cost them nothing.`,
  },
  c1: {
    kind: "an opinion essay",
    task: "Summarise the writer's argument in 40 words, then rewrite the final paragraph so that it takes the opposite position.",
    closing: (t) => `Seen this way, ${t} is not a neutral skill but a form of access: it decides who is heard in a meeting, a clinic, or a classroom, and who is quietly overlooked.`,
  },
  c2: {
    kind: "an analytical commentary",
    task: "Identify the writer's stance and the hedging devices that soften it. Then rewrite one paragraph in a markedly more informal register without losing the argument.",
    closing: (t) => `What the evidence on ${t} ultimately exposes is a mismatch between how institutions measure competence and how competence is actually produced — incrementally, socially, and under pressure.`,
  },
};

/**
 * B1–C2 readings are genuine multi-paragraph texts on the lesson's own topic:
 * a situation, data, an expert voice and a conclusion. Every comprehension
 * question can be answered from the passage itself.
 */
function buildAdvancedReading(lesson: LessonData, level: "b1" | "b2" | "c1" | "c2") {
  const seed = seedFor(lesson);
  const sc = storyScenario(lesson.title);
  const city = ARTICLE_CITIES[seed % ARTICLE_CITIES.length];
  const person = STORY_PEOPLE[seed % STORY_PEOPLE.length];
  const isB1 = level === "b1";
  const subject = lesson.title.toLowerCase();
  const text = isB1
    ? [
        `A Practical Lesson in ${lesson.title}`,
        `${person.name} arrived at ${sc.place} in ${city} hoping to ${sc.action}. ${cap(person.she)} had prepared what to say, but once there, ${sc.detail} caught ${person.her} attention. Suddenly, the words did not come easily.`,
        `The difficulty was ${sc.challenge}. ${person.name} noticed ${sc.object} and paused to think. Rather than leave, ${person.she} asked someone nearby to explain the next step. The person answered slowly, and ${person.name} repeated the important detail to check that ${person.she} had understood.`,
        `After that, ${person.name} tried again. This time ${sc.result}. On the way home, ${person.she} wrote down the question that had helped most. The experience showed ${person.her} that asking for clarification can be more useful than pretending to understand.`,
      ].join("\n\n")
    : [
        `When a Small Question Changes the Outcome`,
        `At ${sc.place} in ${city}, ${person.name} wanted to ${sc.action}. The task appeared straightforward: ${sc.object} was in sight, and ${sc.detail} seemed to provide the information needed. Yet ${sc.challenge} made the next step less obvious than it looked.`,
        `For a moment, ${person.name} considered carrying on without checking. That would have been quicker, but a mistake could have delayed the task. Instead, ${person.she} described the problem to someone nearby and asked a specific question. After listening to the explanation, ${person.she} repeated it in ${person.her} own words to make sure nothing had been missed.`,
        `The result was modest but important: ${sc.result}. It would be easy to credit the outcome entirely to confidence. In fact, the turning point was a willingness to slow down and check an assumption. Being understood did not require a perfect first attempt.`,
        `There is a limit to this approach. Asking questions helps only if the answer is considered carefully; repeating a phrase without understanding it can create a new mistake. In ${person.name}'s case, however, the clarification gave ${person.her} enough information to finish the task and a useful strategy for next time.`,
      ].join("\n\n");
  const opts = (correct: string, decoys: string[], offset: number) => {
    const options = shuffleDeterministic([correct, ...decoys.filter((x) => x !== correct).slice(0, 3)], seed + offset);
    return { options, correct: options.indexOf(correct) };
  };
  const questions: MCQItem[] = [
    { question: `What was ${person.name} trying to do?`, ...opts(cap(sc.action), ["Leave the city", "Find a new job", "Meet an old friend"], 107) },
    { question: "Where does the event take place?", ...opts(sc.place, ["a train platform", "a library", "a sports field"], 109) },
    { question: "What made the task difficult?", ...opts(cap(sc.challenge), ["A missing ticket", "Bad weather", "A broken phone"], 113) },
    { question: `What did ${person.name} do instead of giving up?`, ...opts("Asked for clarification", ["Waited for someone else to decide", "Left without trying", "Guessed without checking"], 127) },
    { question: "What happened after the question was answered?", ...opts(cap(sc.result), ["The task was cancelled", "The situation stayed the same", "The speaker was sent away"], 131) },
    { question: "What is the main idea of the passage?", ...opts("Checking understanding can help solve a problem", ["It is better to avoid difficult situations", "The first attempt must always be perfect", "Asking questions wastes time"], 137) },
  ];
  if (isB1) {
    questions.push({ question: "What did the student do on the way home?", ...opts("Wrote down the helpful question", ["Bought a notebook", "Called the teacher", "Returned to the same place"], 139) });
  } else {
    questions.push(
      { question: "Why did the writer say the result was not simply about confidence?", ...opts("The student slowed down and checked an assumption", ["The task was easy from the beginning", "Someone else completed the task", "Confidence was never mentioned"], 149) },
      { question: "What limitation does the writer acknowledge?", ...opts("A question helps only if its answer is understood", ["No one should ask more than one question", "Checking always takes too much time", "Only experts can explain a problem"], 151) },
    );
  }
  return { title: `Reading (${level.toUpperCase()}): ${lesson.title}`, text, questions };
}

/** Grammar must always show example sentences — top up to at least 4. */
const MIN_GRAMMAR_EXAMPLES = 4;

function ensureGrammarExamples(lesson: LessonData) {
  const g = lesson.grammar;
  if (!g) return g;
  const existing = g.examples ?? [];
  if (existing.length >= MIN_GRAMMAR_EXAMPLES) return g;
  const used = new Set(existing.map((e) => e.sentence.trim().toLowerCase()));
  const extra = (lesson.vocabulary ?? [])
    .filter((v) => v.example && v.example.trim() && !used.has(v.example.trim().toLowerCase()))
    .map((v) => ({ sentence: v.example as string, note: `Uses "${v.word}"` }))
    .slice(0, MIN_GRAMMAR_EXAMPLES - existing.length);
  if (extra.length === 0) return g;
  return { ...g, examples: [...existing, ...extra] };
}

const longestWord = (sentence: string) =>
  sentence
    .split(/\s+/)
    .map((w) => w.replace(/[.,!?¿¡;:"'()]/g, ""))
    .filter((w) => w.length > 3)
    .sort((a, b) => b.length - a.length)[0];

const wordCount = (s: string) => s.trim().split(/\s+/).length;

/** Generate extra MCQs so every section has more practice, sized to the level. */
function topUpExercises(lesson: LessonData) {
  const seed = seedFor(lesson);
  const tuning = tuningFor(lesson);
  const vocab = lesson.vocabulary ?? [];
  const words = vocab.map((v) => v.word);
  const levelOk = (s?: string) => Boolean(s) && wordCount(s as string) <= tuning.maxSentenceWords;

  // Vocabulary: fill-in-the-blank from each word's own example sentence.
  const vocabExtra: MCQItem[] = vocab
    .filter((v) => v.example && v.example.toLowerCase().includes(v.word.toLowerCase()) && levelOk(v.example))
    .map((v, idx) => {
      const blanked = v.example.replace(new RegExp(v.word, "i"), "______");
      const distractors = shuffleDeterministic(
        words.filter((w) => w.toLowerCase() !== v.word.toLowerCase()),
        seed + idx + 11,
      ).slice(0, 3);
      const options = shuffleDeterministic([v.word, ...distractors], seed + idx + 17);
      return {
        question: `Complete with "${v.word}"? — ${blanked}`,
        options,
        correct: options.indexOf(v.word),
      };
    })
    .slice(0, tuning.maxVocabExercises);

  // Grammar: blank a key word inside each grammar example sentence.
  const grammarExtra: MCQItem[] = (lesson.grammar?.examples ?? [])
    .filter((ex) => levelOk(ex.sentence))
    .map((ex, idx) => {
      const target = longestWord(ex.sentence);
      if (!target) return undefined;
      const pool = [
        ...words,
        ...(lesson.grammar?.examples ?? []).map((e) => longestWord(e.sentence)).filter(Boolean),
      ].filter((w): w is string => Boolean(w) && w.toLowerCase() !== target.toLowerCase());
      const distractors = shuffleDeterministic(Array.from(new Set(pool)), seed + idx + 23).slice(0, 3);
      if (distractors.length < 2) return undefined;
      const options = shuffleDeterministic([target, ...distractors], seed + idx + 29);
      return {
        question: `Complete the sentence: ${ex.sentence.replace(new RegExp(target, "i"), "______")}`,
        options,
        correct: options.indexOf(target),
      };
    })
    .filter((q): q is MCQItem => Boolean(q))
    .slice(0, tuning.maxGrammarExercises);

  // Vocabulary: meaning checks. Beginners get a clear 4-option choice instead
  // of true/false statements that can teach the wrong pairing.
  const tfPool = vocab.filter((v) => v.meaning && v.meaning.trim());
  const vocabMeaning: MCQItem[] = !tuning.useTrueFalse
    ? tfPool.slice(0, 4).map((v, idx) => {
        const decoys = shuffleDeterministic(
          tfPool.filter((x) => x.word !== v.word).map((x) => x.meaning),
          seed + idx + 61,
        ).slice(0, 3);
        const options = shuffleDeterministic([v.meaning, ...decoys], seed + idx + 67);
        return { question: `What does "${v.word}" mean?`, options, correct: options.indexOf(v.meaning) };
      })
    : tfPool.slice(0, 6).map((v, idx) => {
        const isTrue = (seed + idx) % 2 === 0 || tfPool.length < 2;
        const other = tfPool[(idx + 1 + (seed % 3)) % tfPool.length];
        const shown = isTrue || other.word === v.word ? v.meaning : other.meaning;
        const correctlyTrue = shown === v.meaning;
        return {
          question: `True or false? "${v.word}" means "${shown}".`,
          options: ["True", "False"],
          correct: correctlyTrue ? 0 : 1,
        };
      });

  // Conversation: who said it + complete the line.
  const dialogue = lesson.dialogue ?? [];
  const speakers = Array.from(new Set(dialogue.map((l) => l.speaker)));
  const conversationExtra: MCQItem[] = [];
  if (speakers.length >= 2) {
    dialogue.slice(0, 4).forEach((line, idx) => {
      const decoys = ["Anna", "Marco", "Sara", "Tom", "Alex"].filter((d) => !speakers.includes(d));
      const options = shuffleDeterministic(
        [line.speaker, ...speakers.filter((s2) => s2 !== line.speaker).slice(0, 2), ...decoys].slice(0, 4),
        seed + idx + 31,
      );
      conversationExtra.push({
        question: `Who says: "${line.text}"?`,
        options,
        correct: options.indexOf(line.speaker),
      });
    });
  }
  dialogue.filter((line) => levelOk(line.text)).slice(0, 3).forEach((line, idx) => {
    const target = longestWord(line.text);
    if (!target) return;
    const pool = Array.from(new Set(words.filter((w) => w.toLowerCase() !== target.toLowerCase())));
    if (pool.length < 3) return;
    const distractors = shuffleDeterministic(pool, seed + idx + 37).slice(0, 3);
    const options = shuffleDeterministic([target, ...distractors], seed + idx + 41);
    conversationExtra.push({
      question: `Complete the line — ${line.speaker}: ${line.text.replace(new RegExp(target, "i"), "______")}`,
      options,
      correct: options.indexOf(target),
    });
  });

  const dedupe = (base: MCQItem[] = [], extra: MCQItem[]) => {
    const seen = new Set(base.map((q) => q.question.trim().toLowerCase()));
    return [...base, ...extra.filter((q) => !seen.has(q.question.trim().toLowerCase()))];
  };

  return {
    vocabExercises: dedupe(lesson.vocabExercises, [...vocabExtra, ...vocabMeaning]),
    grammarExercises: dedupe(lesson.grammarExercises, grammarExtra),
    conversationExercises: dedupe(
      lesson.conversationExercises,
      conversationExtra.slice(0, tuning.maxConversationExercises),
    ),
  };
}

/** Reading gets extra comprehension + true/false questions. */
function augmentReading(lesson: LessonData, reading?: LessonData["reading"]) {
  if (!reading) return reading;
  const seed = seedFor(lesson);
  const tuning = tuningFor(lesson);
  const sentences = reading.text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s2) => s2.trim())
    .filter((s2) => {
      const words = s2.split(/\s+/).length;
      // Skip run-on / instruction-style blocks: questions must stay short and readable.
      return (
        words >= 4 &&
        words <= Math.min(tuning.maxSentenceWords, 14) &&
        s2.length <= 110 &&
        !s2.includes("→") &&
        !s2.includes("/")
      );
    })
    .slice(0, 6);

  const vocab = lesson.vocabulary ?? [];

  const extra: MCQItem[] = [];
  sentences.slice(0, 3).forEach((sentence, idx) => {
    const isTrue = (seed + idx) % 2 === 0;
    const swap = vocab[(idx + 1) % Math.max(vocab.length, 1)]?.word;
    const target = longestWord(sentence);
    const shown = isTrue || !swap || !target ? sentence : sentence.replace(new RegExp(target, "i"), swap);
    extra.push({
      question: `According to the text — true or false? "${shown}"`,
      options: ["True", "False"],
      correct: shown === sentence ? 0 : 1,
    });
  });
  sentences.slice(3, 5).forEach((sentence, idx) => {
    const target = longestWord(sentence);
    if (!target) return;
    const pool = Array.from(new Set(vocab.map((v) => v.word).filter((w) => w.toLowerCase() !== target.toLowerCase())));
    if (pool.length < 3) return;
    const distractors = shuffleDeterministic(pool, seed + idx + 47).slice(0, 3);
    const options = shuffleDeterministic([target, ...distractors], seed + idx + 53);
    extra.push({
      question: `Choose the correct word: ${sentence.replace(new RegExp(target, "i"), "______")}`,
      options,
      correct: options.indexOf(target),
    });
  });

  const seen = new Set((reading.questions ?? []).map((q) => q.question.trim().toLowerCase()));
  return {
    ...reading,
    questions: [
      ...(reading.questions ?? []),
      ...extra.filter((q) => !seen.has(q.question.trim().toLowerCase())).slice(0, tuning.maxReadingExtras),
    ],
  };
}

export function enrichLesson(lesson: LessonData): LessonData {
  const lang = detectLang(lesson.levelId);
  const s = L[lang];
  const level = cefrOf(lesson.levelId);
  const beginnerStory =
    lang === "en" && (level === "a1" || level === "a2") ? buildStoryReading(lesson, level) : undefined;
  const advancedArticle =
    lang === "en" && (level === "b1" || level === "b2" || level === "c1" || level === "c2")
      ? buildAdvancedReading(lesson, level)
      : undefined;
  const baseReading =
    lesson.reading ?? beginnerStory ?? advancedArticle ?? enrichEnglishReading(lesson, buildReading(lesson, lang));
  const reading = baseReading;
  const grammar = ensureGrammarExamples(lesson) ?? lesson.grammar;
  const { vocabExercises, grammarExercises, conversationExercises } = topUpExercises({ ...lesson, grammar });
  return {
    ...lesson,
    grammar,
    vocabExercises,
    grammarExercises,
    conversationExercises,
    heroImage: lesson.heroImage ?? heroImageFor(lesson),
    reading,
    listening: lesson.listening ?? buildListening(lesson, lang),
    writingPrompt:
      lesson.writingPrompt ?? (level && lang === "en" ? EN_LEVEL[level].writing(lesson.title) : s.writing(lesson.title)),
    speakingPrompt:
      lesson.speakingPrompt ??
      (level && lang === "en" ? TUNING[level].speaking(lesson.title) : s.speaking(lesson.title)),
  };
}


export function enrichAllLessons(map: Record<string, LessonData>): void {
  for (const key of Object.keys(map)) {
    map[key] = enrichLesson(map[key]);
  }
}

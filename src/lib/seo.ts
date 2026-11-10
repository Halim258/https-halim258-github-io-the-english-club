export const SITE_URL = "https://englishclubwebsite.com";

export const PUBLIC_PAGE_SEO: Record<string, { title: string; description: string }> = {
  "/": {
    title: "English Courses in Alexandria | The English Club — كورسات انجليزي",
    description: "Learn English at The English Club in Agamy, Alexandria. Explore English courses, IELTS preparation, kids’ English and online tutors. كورسات انجليزي في اسكندرية.",
  },
  "/book-tutor": {
    title: "Online English Tutors from Egypt | The English Club Alexandria",
    description: "Meet Egypt-based English tutors, explore their profiles and available times, and book an eight-class online English package with The English Club Alexandria.",
  },
  "/teachers": {
    title: "Meet Our English Teachers | The English Club Alexandria",
    description: "Meet the teachers at The English Club Alexandria and explore their English teaching specialties before choosing your lessons.",
  },
  "/groups": {
    title: "English Class Groups in Alexandria | The English Club",
    description: "Explore English class groups at The English Club in Agamy, Alexandria, and find a group and schedule that suit your learning goals.",
  },
  "/placement-test": {
    title: "English Level Placement Test | The English Club Alexandria",
    description: "Take the English Club placement test to estimate your English level and choose a suitable course. اختبار تحديد مستوى اللغة الانجليزية.",
  },
  "/schedule": {
    title: "Monthly Club Events in Alexandria | The English Club",
    description: "See this month’s activities at The English Club Alexandria, with dates and times in English and Arabic. جدول أنشطة ذا انجلش كلوب في اسكندرية.",
  },
  "/menu": {
    title: "Café Menu & Workspace Prices | The English Club Alexandria",
    description: "Browse The English Club Alexandria café menu, drinks, workspace and private room prices in EGP. منيو ذا انجلش كلوب في اسكندرية.",
  },
  "/blog": {
    title: "English Learning Articles | The English Club Alexandria",
    description: "Read English learning articles and study tips from The English Club Alexandria for your language learning journey.",
  },
  "/contact": {
    title: "Contact The English Club in Agamy, Alexandria | تواصل معنا",
    description: "Contact The English Club Alexandria about English courses, online lessons and club activities. Connect through WhatsApp, Facebook or Instagram.",
  },
  "/apply-teacher": {
    title: "Apply to Teach English | The English Club Alexandria",
    description: "Apply to teach English online or at The English Club in Alexandria. Send your teaching experience, qualifications and availability through our application form.",
  },
  "/movies": {
    title: "English Movie Club | The English Club Alexandria",
    description: "Explore films with vocabulary and reading activities at The English Club Alexandria’s English movie club.",
  },
  "/gallery": {
    title: "Club Photos & Events | The English Club Alexandria — صور النادي",
    description: "See photos from classes, movie nights, chess and darts tournaments at The English Club in Agamy, Alexandria. صور أنشطة ذا انجلش كلوب.",
  },
  "/fm": {
    title: "English Radio Listening | The English Club Alexandria",
    description: "Listen to English-language radio stations with The English Club Alexandria and make listening practice part of your day.",
  },
};

export function getPageSeo(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = PUBLIC_PAGE_SEO[path];
  return {
    path,
    title: page?.title ?? "Your Account | The English Club Alexandria",
    description: page?.description ?? "Sign in to access your private learning records and account at The English Club Alexandria.",
    indexable: Boolean(page),
    canonical: `${SITE_URL}${path}`,
  };
}
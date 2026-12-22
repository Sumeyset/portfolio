export const projects = [
  {
    id: 1,
    title: "BookWorm",
    featured: true,
    tagline: "Your reading life, beautifully shelved.",
    description:
      "A cosy reading app where every book you finish lands on the shelves of your own illustrated room. Readers track paper books, audiobooks and their own PDFs and EPUBs, keep streaks, join book clubs and live reading rooms, and ask Barnaby, an AI reading companion, what to read next — without spoilers.",
    year: "2026",
    stack: ["Laravel", "PHP", "JavaScript", "Vite", "Open Library API"],
    image: "/images/bookworm/cover.webp",
    liveUrl: "https://bookworm.shamz.dev",
    githubUrl: "https://github.com/Sumeyset/bookworm",
    highlights: [
      { value: "4", label: "Languages" },
      { value: "AI", label: "Reading companion" },
      { value: "4", label: "Rooms to decorate" },
      { value: "0", label: "Irrelevant ads" },
    ],
    gallery: [
      { src: "/images/bookworm/friends.webp", label: "Book clubs & feed", size: "large" },
      { src: "/images/bookworm/barnaby.webp", label: "Barnaby, AI companion", size: "tall" },
      { src: "/images/bookworm/year.webp", label: "Challenges & year in books", size: "small" },
      { src: "/images/bookworm/quotes.webp", label: "Quote cards", size: "small" },
      { src: "/images/bookworm/room.webp", label: "A room that grows", size: "wide" },
      { src: "/images/bookworm/insights.webp", label: "Reading insights", size: "wide" },
      { src: "/images/bookworm/tree.webp", label: "Living tree shelf", size: "small" },
      { src: "/images/bookworm/christmas.webp", label: "Christmas tree shelf", size: "small" },
      { src: "/images/bookworm/features.webp", label: "Everything a reader needs", size: "wide" },
    ],
  },
  {
    id: 2,
    title: "ClassBridge",
    description:
      "A bilingual (English and Azerbaijani) classroom platform for English teachers. Teachers publish quizzes, reading, writing and listening tasks; students join with a class code, no account needed. AI turns a PDF of questions into a ready quiz and suggests grades for students' writing.",
    year: "2026",
    stack: ["JavaScript", "Supabase", "Gemini API", "HTML", "CSS"],
    image: "/images/classbridge.webp",
    liveUrl: "https://classbridge.shamz.dev",
    githubUrl: "https://github.com/Sumeyset/classbridge",
  },
];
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
      {
        src: "/images/bookworm/room-card.webp",
        label: "A room that grows",
        text: "Every finished book lands on a real shelf. Readers pick a window nook, a living tree, a library bookcase or a Christmas tree shelf, and decorate it with acorns earned by reading.",
      },
      {
        src: "/images/bookworm/barnaby.webp",
        label: "Barnaby, AI companion",
        text: "An AI reading friend that lives inside every book. Ask what to read next, who a character was, or for a catch-up, without spoilers.",
      },
      {
        src: "/images/bookworm/friends.webp",
        label: "Book clubs & feed",
        text: "A calm social feed about books only: book clubs, buddy reads, live reading rooms and a wall of favourite lines.",
      },
      {
        src: "/images/bookworm/insights-card.webp",
        label: "Reading insights",
        text: "Pages per month, reading habits, favourite authors and this year compared with the last, on desktop and phone.",
      },
      {
        src: "/images/bookworm/quotes.webp",
        label: "Quote cards",
        text: "Tap a line you love and turn it into a shareable card, with eight colour designs and five typefaces.",
      },
      {
        src: "/images/bookworm/year.webp",
        label: "Challenges & year in books",
        text: "Monthly challenges, streaks with freezes, and a “Year in books” story readers share every December.",
      },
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
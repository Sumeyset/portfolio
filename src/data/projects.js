export const projects = [
  {
    id: 1,
    title: "BookWorm",
    featured: true,
    tagline: "Your reading life, beautifully shelved.",
    summary:
      "A cosy reading tracker where every finished book lands on the shelf of your own illustrated room.",
    teaser: "Barnaby, an AI reading companion",
    description:
      "A reading tracker and book community where every book you finish lands on the shelves of your own illustrated room. It has a built-in PDF and EPUB reader, reading streaks and challenges, book clubs, reviews and library import, plus Barnaby, an AI reading companion who suggests what to read next without spoilers.",
    year: "2026",
    stack: ["Laravel", "PHP", "Blade", "Tailwind CSS", "JavaScript", "Open Library API"],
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
    featured: true,
    tagline: "Every English class, on one page.",
    summary:
      "A bilingual classroom platform where AI turns PDFs into quizzes and helps grade students' writing.",
    teaser: "PDF → ready quiz in 12 seconds",
    description:
      "A bilingual (English and Azerbaijani) platform for English teachers to set tasks, mark writing and track results. Students join with a class code, no account needed. AI turns PDF mock exams into online tests and suggests writing grades from the teacher's own rubric. It's secure by design: quizzes are marked on the server, and database rules keep each teacher's classes private.",
    year: "2026",
    stack: ["JavaScript", "Supabase", "PostgreSQL", "Gemini API", "TypeScript", "HTML", "CSS"],
    image: "/images/classbridge/cover.webp",
    liveUrl: "https://classbridge.shamz.dev",
    githubUrl: "https://github.com/Sumeyset/classbridge",
    highlights: [
      { value: "2", label: "Languages, EN & AZ" },
      { value: "12s", label: "From PDF to quiz" },
      { value: "AI", label: "Writing feedback" },
      { value: "0", label: "Student sign-ups" },
    ],
    tour: [
      {
        src: "/images/classbridge/pdf.webp",
        device: "desktop",
        label: "Quizzes from a PDF",
        text: "The teacher drops in a worksheet PDF or a photo of one. AI copies every question, option and answer into an editable quiz in about twelve seconds.",
      },
      {
        src: "/images/classbridge/join.webp",
        device: "phone",
        label: "Join with a class code",
        text: "Students type their name and the class code once. No accounts or passwords, and the phone remembers them after that.",
      },
      {
        src: "/images/classbridge/quiz.webp",
        device: "phone",
        label: "Quizzes that mark themselves",
        text: "Multiple choice and short answers are checked the moment a student submits, with every right and wrong answer shown.",
      },
      {
        src: "/images/classbridge/game.webp",
        device: "desktop",
        label: "The teacher's own games",
        text: "Any HTML activity, even one made with AI, runs inside the class page and reports its score back to the results table.",
      },
      {
        src: "/images/classbridge/ai-grading.webp",
        device: "desktop",
        label: "Writing graded with AI",
        text: "One click suggests a grade out of ten from the class rubric, lists each mistake with its correction, and leaves the final say to the teacher.",
      },
      {
        src: "/images/classbridge/results.webp",
        device: "desktop",
        label: "Every result in one table",
        text: "Scores per student and per task, class averages, and essays still waiting to be graded, ready to copy into a spreadsheet.",
      },
      {
        src: "/images/classbridge/az.webp",
        device: "phone",
        label: "English and Azerbaijani",
        text: "The whole interface switches language with one tap, for students and teachers alike.",
      },
    ],
  },
];

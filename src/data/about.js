// Everything on the About section lives here.
// Text in [square brackets] is a gap for you to fill: it shows up highlighted
// on the page until you replace it (and remove the brackets).

export const about = {
  // Your photo: put it in public/images/ and write its path, e.g. "/images/me.webp".
  // While this is null, a placeholder shows instead.
  photo: null,
  photoCaption: "[Baku, 2026]",

  // The headline: "I build things for ..." cycles through these words
  rotating: ["teachers", "readers", "real people"],

  lead: "Hi, I'm [Shams], a [student / self-taught] developer from [Baku]. I don't build apps for practice. I build them for someone.",

  story: [
    "ClassBridge started when [my English teacher] needed one place for quizzes, homework and grades. Today [it runs their classes], and AI turns PDF worksheets into quizzes and helps with grading writing.",
    "BookWorm started for a simpler reason: I love reading, and every reading tracker I tried felt like a spreadsheet. So I built one that feels like a cosy room.",
  ],

  values: [
    {
      title: "Finish things",
      text: "Both projects are live on my own domain, not stuck in a repo.",
    },
    {
      title: "Design is part of the job",
      text: "If it works but feels bad to use, it isn't done yet.",
    },
    {
      title: "AI where it earns its place",
      text: "Not a gimmick: it should save someone real time, like an hour of grading.",
    },
  ],

  toolkit: [
    { group: "Frontend", items: ["JavaScript", "React", "HTML", "CSS", "Vite"] },
    { group: "Backend", items: ["PHP", "Laravel", "CodeIgniter", "Node.js", "Python", "Flask"] },
    { group: "Data & AI", items: ["Supabase", "PostgreSQL", "Pandas", "Gemini API"] },
  ],

  // The "Right now" card
  now: [
    { label: "Building", text: "this portfolio, and [the next BookWorm feature]" },
    { label: "Reading", text: "[the book you're reading now]" },
    { label: "Learning", text: "[TypeScript]" },
  ],
  lookingFor: "[an internship / a junior developer role / freelance projects]",
};

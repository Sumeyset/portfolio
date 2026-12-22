// Everything on the About section lives here.
// Text in [square brackets] is a gap for you to fill: it shows up highlighted
// on the page until you replace it (and remove the brackets).

export const about = {
  // Your photo: put it in public/images/ and write its path, e.g. "/images/me.webp".
  // While this is null, a placeholder shows instead.
  photo: "/images/me.webp",
  photoCaption: "Shumeysat, 2026",

  // The headline: "I build things for ..." cycles through these words
  rotating: ["teachers", "readers", "real people"],

  lead: "Hi, I'm Shumeysat. I'm a student, and I learn best by building things someone actually needs.",

  story: [
    "ClassBridge came from my own lessons. I teach English, and the worksheets, homework and marking were spread across chats and notebooks. So I made one page for all of it: quizzes that mark themselves, a place for writing, and AI that turns a PDF worksheet into a quiz.",
    "BookWorm started for a simpler reason: I love reading, and every reading tracker I tried felt like a spreadsheet. So I tried to make one that feels more like a cosy room.",
  ],

  values: [
    {
      title: "Finish things",
      text: "Both projects are live on my own domain, not half-done in a folder.",
    },
    {
      title: "Design is part of the job",
      text: "If it works but feels confusing to use, I keep going.",
    },
    {
      title: "AI only where it helps",
      text: "Not because it's trendy, but when it saves real time, like checking a pile of essays.",
    },
  ],

  toolkit: [
    { group: "Frontend", items: ["JavaScript", "React", "HTML", "CSS", "Vite"] },
    { group: "Backend", items: ["PHP", "Laravel", "CodeIgniter", "Node.js", "Python", "Flask"] },
    { group: "Data & AI", items: ["Supabase", "PostgreSQL", "Pandas", "Gemini API"] },
  ],

  // The "Right now" card
  now: [
    { label: "Building", text: "Planning my next project. Stay tuned." },
    { label: "Reading", text: "Les Misérables, volume 2" },
    { label: "Learning", text: "Motoko" },
  ],
  lookingFor: "Internships and junior developer roles",
};

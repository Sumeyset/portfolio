// Everything on the About section lives here.
// Text in [square brackets] is a gap for you to fill: it shows up highlighted
// on the page until you replace it (and remove the brackets).

export const about = {
  // Your photo: put it in public/images/ and write its path, e.g. "/images/me.webp".
  // While this is null, a placeholder shows instead.
  photo: "/images/me.webp",
  photoCaption: "Baku, 2026",

  // The headline: "I build things for ..." cycles through these words
  rotating: ["teachers", "readers", "real people"],

  lead: "Hi, I'm Shumeysat, an IT student in Baku and a freelance web developer. I learn best by building things someone actually needs.",

  story: [
    "Right now that's Villarent.az, a live house rental booking site, where I work with another developer on the booking-payment system: new notification and reporting features, and bug fixes that keep the site stable.",
    "In my own time I build what I wish existed. BookWorm started because every reading tracker I tried felt like a spreadsheet, so I made one that feels like a cosy room. ClassBridge gives English teachers one page for tasks, marking and results, with AI where it saves them real time.",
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
    { group: "Frontend", items: ["JavaScript", "React", "HTML", "CSS", "Tailwind CSS", "Bootstrap"] },
    { group: "Backend", items: ["PHP", "Laravel", "CodeIgniter", "Python", "Flask", "Node.js", "Express.js", "REST APIs"] },
    { group: "Data & AI", items: ["SQL", "MySQL", "PostgreSQL", "Oracle", "Supabase", "Pandas", "Gemini API"] },
    { group: "Tools", items: ["Git", "GitHub", "Vite", "Command line"] },
  ],

  // Experience & education: a short timeline
  timeline: [
    {
      when: "09/2026 – now",
      title: "Web Developer",
      where: "Villarent.az · freelance, remote",
      text: "Notification and reporting features for the booking-payment system, and bug fixes on the live site.",
    },
    {
      when: "09/2025 – now",
      title: "B.Sc. Information Technologies",
      where: "UNEC, Baku · taught in English",
      text: "GPA 99.47 / 100. Among the top 15 students in the Faculty of Digital Economics after the first two semesters.",
    },
  ],

  // The "Right now" card
  now: [
    { label: "Building", text: "booking features at Villarent.az" },
    { label: "Reading", text: "Les Misérables, volume 2" },
    { label: "Learning", text: "Motoko" },
    { label: "Off-screen", text: "knitting and crosswords" },
  ],
  lookingFor: "Internships and junior developer roles",
};

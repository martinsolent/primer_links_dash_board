// Example: a projects overview.
// To use it, copy this file over the data.js next to index.html
// (or copy index.html into this folder and open it here).

const DASHBOARD = {
  title: "My projects",
  intro: "An overview of my GitHub projects. Each card links to the repo, and to the live site where there is one.",
  footer: "Example data: a few of Martin Reid's public repos (github.com/martinsolent).",
  picture: "folder",
  view: "banner",
  storageKey: "projects-example",

  tags: { "MIT": "green", "CC BY 4.0": "blue" },

  categories: [
    { id: "tools",    name: "Tools and calculators", colour: "blue",   picture: "calculator" },
    { id: "teaching", name: "Teaching guides",       colour: "purple", picture: "book" },
    { id: "fun",      name: "Music and sound",       colour: "orange", picture: "music" }
  ],

  items: [
    { title: "Module average grade calculator", category: "tools", picture: "calculator",
      description: "Works out a student's module or year average from their marks.",
      url: "https://github.com/martinsolent/Module-average-grade-calculator" },

    { title: "Degree classification calculator", category: "tools", picture: "cap",
      description: "Estimates a final degree classification from level 5 and level 6 results.",
      url: "https://github.com/martinsolent/solent-degree-class" },

    { title: "UX consent form", category: "tools", picture: "form",
      description: "A generic informed consent form for face-to-face user testing.",
      url: "https://github.com/martinsolent/fill_form" },

    { title: "Markdown training", category: "teaching", picture: "doc",
      description: "An interactive guide to writing Markdown.",
      url: "https://github.com/martinsolent/markdown_training" },

    { title: "Raspberry Pi tutorials", category: "teaching", picture: "chip",
      description: "Beginner guides to physical computing with a Raspberry Pi.",
      url: "https://github.com/martinsolent/Raspberry_Pi_3" },

    { title: "John Snow cholera map task", category: "teaching", picture: "map",
      description: "A research methods task built around the 1854 Broad Street cholera map.",
      url: "https://github.com/martinsolent/Snow-cholera-map-research-task" },

    { title: "VFD visualizer", category: "fun", picture: "wave",
      description: "A music visualiser styled like an old vacuum fluorescent display.",
      url: "https://github.com/martinsolent/VFD-Visualizer" },

    { title: "Tessera chord synth", category: "fun", picture: "keyboard",
      description: "A browser chord instrument you play one chord at a time.",
      url: "https://github.com/martinsolent/tessera-chord-synth" }
  ]
};

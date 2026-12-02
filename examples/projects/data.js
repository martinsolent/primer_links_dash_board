// Example: a projects overview.
// To use it, copy this file over the data.js next to index.html
// (or copy index.html into this folder and open it here).

const DASHBOARD = {
  title: "My projects",
  intro: "An overview of my GitHub projects. Each card links to the repo, and to the live site where there is one.",
  footer: "Example data: two of Martin Reid's personal music projects (github.com/martinsolent).",
  picture: "folder",
  view: "banner",
  storageKey: "projects-example",

  categories: [
    { id: "music", name: "Music and sound", colour: "orange", picture: "music" }
  ],

  items: [
    { title: "VFD visualizer", category: "music", picture: "wave", tag: "Web app",
      description: "A music visualiser styled like an old vacuum fluorescent display.",
      url: "https://github.com/martinsolent/VFD-Visualizer",
      site: "https://martinsolent.github.io/VFD-Visualizer/" },

    { title: "Tessera chord synth", category: "music", picture: "keyboard", tag: "Web app",
      description: "A browser chord instrument you play one chord at a time.",
      url: "https://github.com/martinsolent/tessera-chord-synth" }
  ]
};

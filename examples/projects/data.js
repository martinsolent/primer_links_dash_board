// Example: a projects overview.
// To use it, copy this file over the data.js next to index.html
// (or copy index.html into this folder and open it here).

const DASHBOARD = {
  title: "My projects",
  intro: "An overview of my GitHub projects. Each card links to the repo, and to the live site where there is one.",
  footer: "Example data: a selection of Martin Reid's personal projects (github.com/martinsolent), checked December 2026.",
  picture: "folder",
  view: "banner",
  storageKey: "projects-example",

  tags: { "MIT": "green", "No licence": "grey" },

  categories: [
    { id: "music", name: "Music and sound", colour: "orange", picture: "music" },
    { id: "games", name: "Games",           colour: "purple", picture: "game" },
    { id: "tools", name: "Tools",           colour: "blue",   picture: "board" },
    { id: "labs",  name: "Hands-on labs",   colour: "green",  picture: "chip" }
  ],

  items: [
    { title: "Beatbench 12", category: "music", picture: "apps", tag: "No licence",
      description: "A sampler and groovebox in the browser, with drum, bass and keys kits and a step sequencer.",
      url: "https://github.com/martinsolent/Beatbench_12_browser_sampler_-_groovebox",
      site: "https://martinsolent.github.io/Beatbench_12_browser_sampler_-_groovebox/" },

    { title: "Crossfade MX-2", category: "music", picture: "music", tag: "MIT",
      description: "A two-deck DJ controller in one HTML file, with four built-in tracks to practise with.",
      url: "https://github.com/martinsolent/crossfade_dj_app",
      site: "https://martinsolent.github.io/crossfade_dj_app/" },

    { title: "Driftwire Air Synth", category: "music", picture: "wave", tag: "No licence",
      description: "A synth you play by dragging across a pitch and volume field, like a theremin.",
      url: "https://github.com/martinsolent/driftwire_air_synth",
      site: "https://martinsolent.github.io/driftwire_air_synth/" },

    { title: "Tessera chord synth", category: "music", picture: "keyboard", tag: "No licence",
      description: "A chord instrument for building and playing rich, layered chords from one key.",
      url: "https://github.com/martinsolent/tessera-chord-synth",
      site: "https://martinsolent.github.io/tessera-chord-synth/" },

    { title: "VFD visualizer", category: "music", picture: "chart", tag: "MIT",
      description: "A music visualiser styled like the glowing vacuum fluorescent display on an old hi-fi.",
      url: "https://github.com/martinsolent/VFD-Visualizer",
      site: "https://martinsolent.github.io/VFD-Visualizer/" },

    { title: "Cosmo Raider", category: "games", picture: "star", tag: "MIT",
      description: "A retro handheld-style space shooter in a single HTML file.",
      url: "https://github.com/martinsolent/cosmo_raider",
      site: "https://martinsolent.github.io/cosmo_raider/" },

    { title: "Pool Sub", category: "games", picture: "game", tag: "No licence",
      description: "Drive a home-built radio-controlled submarine with a clear hull, filling and emptying its tank to dive and rise.",
      url: "https://github.com/martinsolent/pool-sub",
      site: "https://martinsolent.github.io/pool-sub/" },

    { title: "Wireboard", category: "tools", picture: "board", tag: "MIT",
      description: "A browser wireframing tool for laying out screens and linking them into clickable prototypes.",
      url: "https://github.com/martinsolent/wireboard_app",
      site: "https://martinsolent.github.io/wireboard_app/" },

    { title: "UMLboard", category: "tools", picture: "sheet", tag: "MIT",
      description: "A free browser tool for drawing UML diagrams.",
      url: "https://github.com/martinsolent/uml_broard",
      site: "https://martinsolent.github.io/uml_broard/" },

    { title: "Start page", category: "tools", picture: "apps", tag: "MIT",
      description: "A browser start page of website shortcuts, each with an icon and label, grouped into sections.",
      url: "https://github.com/martinsolent/start_page" },

    { title: "Card dashboard", category: "tools", picture: "browser", tag: "MIT",
      description: "This template: a one-page card dashboard for links or projects, updated from one data file.",
      url: "https://github.com/martinsolent/primer_links_dash_board",
      site: "https://martinsolent.github.io/primer_links_dash_board/" },

    { title: "Pi 5 Lab", category: "labs", picture: "chip", tag: "No licence",
      description: "Explore a Raspberry Pi 5 board, wire up parts and try Python lessons in a simulator before running them on a real Pi.",
      url: "https://github.com/martinsolent/pi_5_lab_explore_wire_code",
      site: "https://martinsolent.github.io/pi_5_lab_explore_wire_code/" },

    { title: "Blink Lab", category: "labs", picture: "check", tag: "No licence",
      description: "Wire up a blinking LED on a virtual breadboard step by step, then run the code.",
      url: "https://github.com/martinsolent/blink_lab_wire_code_blink",
      site: "https://martinsolent.github.io/blink_lab_wire_code_blink/" },

    { title: "Perceptron Bench", category: "labs", picture: "gauge", tag: "MIT",
      description: "Flip switches and turn weight knobs to watch a single artificial neuron learn.",
      url: "https://github.com/martinsolent/Perceptron-Bench",
      site: "https://martinsolent.github.io/Perceptron-Bench/" }
  ]
};

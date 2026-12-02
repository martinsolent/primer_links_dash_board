# Card dashboard

A one-page dashboard that shows your links or projects as cards, grouped into categories. You can use it as a browser start page, a set of course links, or an overview of your GitHub projects.

It's plain HTML with no build step and nothing to install. Your content sits in one file, `data.js`, and you can update it by hand or ask Claude to do it for you. The free version of Claude is enough.

**What you get**

- Search box (press `/` to jump to it)
- Category buttons to show or hide groups of cards
- Two card styles: a small icon, or a coloured banner with a line drawing
- Light and dark mode, following your device setting
- The page remembers your hidden categories and card style
- A warning box at the top if something in `data.js` doesn't look right

## What's in the repo

| File | What it does | Do you edit it? |
| --- | --- | --- |
| `index.html` | The page itself | No |
| `data.js` | Your title, categories and cards | **Yes, this is the one** |
| `CLAUDE.md` | Instructions for Claude, so it updates `data.js` the right way | No |
| `examples/projects/data.js` | A sample projects overview | Copy it if you want a projects page |
| `LICENSE` | MIT licence | No |

## Get your own copy

**On GitHub (recommended)**

1. Click **Use this template** at the top of this repo, then **Create a new repository**. Give it a name, e.g. `my-links`.
2. In your new repo, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
3. Wait a minute or two. Your dashboard will be at `https://your-username.github.io/my-links/`.

**On your own computer**

1. Click **Code → Download ZIP** and unzip it.
2. Keep `index.html` and `data.js` in the same folder.
3. Double-click `index.html` to open it in your browser.

To use it as your browser's start page, set the home page to your GitHub Pages address, or to the local file (e.g. `file:///C:/Users/you/my-links/index.html`).

## Update it with Claude (free version)

You don't need to know any code. Claude edits `data.js` and you paste the result back.

1. Download `data.js` and `CLAUDE.md` from your repo. On GitHub, open each file and use the **Download raw file** button.
2. Go to [claude.ai](https://claude.ai), start a new chat and attach both files.
3. Type what you want, e.g. one of the prompts below.
4. Claude gives you a new `data.js`. Copy all of it.
5. On GitHub, open `data.js`, click the pencil icon (**Edit this file**), select everything (Ctrl+A or Cmd+A), paste, and click **Commit changes**.
6. Give GitHub Pages a minute, then refresh your dashboard.

If you're working on your computer instead, paste the new text over your local `data.js` and save it.

**Tip:** If your Claude plan includes Projects, make a project for your dashboard and add `CLAUDE.md` and `data.js` to its files. Then you only have to say what you want in each new chat. Remember to update the copy of `data.js` in the project after each change.

### Prompts you can copy

Adding links:

```
Follow CLAUDE.md. Add these links to my dashboard:
- Moodle, https://moodle.example.ac.uk, the university's learning site
- Timetable, https://timetable.example.ac.uk
Give me the whole updated data.js.
```

Saving your usage on big files (you paste the new entries in yourself):

```
Follow CLAUDE.md. Give me just the new card entries for these links,
and tell me where they go: [your links]
```

Starting from an old page or your bookmarks (attach the old HTML page or a bookmarks export file instead of `data.js`):

```
Follow CLAUDE.md. Turn the links in this file into a new data.js.
Group them into sensible categories and write a short description for each.
List anything you weren't sure about.
```

Making a projects overview:

```
Follow CLAUDE.md. Make a data.js for a projects overview from these
GitHub repos. Use the repo link as the url and the live site as "site"
where I've given one: [list of repos]
```

Tidying up:

```
Follow CLAUDE.md. Add a label "Archived" to these cards: ...
Move the Figma cards into a new category called Design, coloured pink.
```

Fixing a broken page (when the page says it couldn't read `data.js`):

```
My dashboard says it couldn't read data.js. Find the mistake and give
me the corrected file.
```

## Update it by hand

Open `data.js` in any text editor, or edit it straight on GitHub with the pencil icon. A card looks like this:

```js
{ title: "Met Office", category: "everyday", tag: "Web app", picture: "cloud",
  description: "Weather forecasts for the UK.",
  url: "https://www.metoffice.gov.uk/" },
```

Copy an existing card, paste it where you want the new one, and change the text. Things to watch:

- Text goes inside `"double quotes"`.
- Every card ends with `},` (the comma matters).
- `category` must match one of the category `id`s at the top of the file.
- In Windows paths, double the backslashes: `"C:\\Users\\you\\Documents"`.

If you get something wrong, the page will either show a yellow box listing the problems or say it couldn't read `data.js`. Undo your last change, or ask Claude to fix it.

## Settings and fields

The top of `data.js` sets up the page:

| Setting | What it does |
| --- | --- |
| `title` | Page title |
| `intro` | One line under the title. Leave it out for an automatic count |
| `footer` | Small line at the bottom. Leave it out for none |
| `picture` | Drawing next to the title |
| `view` | `"icon"` or `"banner"`, how cards look on a first visit |
| `showFirst` | How many cards a category shows before a **View all** button (default 8) |
| `storageKey` | Only needed if you have several dashboards on the same GitHub account. Give each a different word so their saved settings stay separate |
| `tags` | Fixes the dot colour for a tag, e.g. `{ "PDF": "red" }` |

Each category has an `id` (a short word the cards point to), a `name` (shown on the page), a `colour` and a default `picture`.

Each card can have:

| Field | Needed? | What it does |
| --- | --- | --- |
| `title` | Yes | Card name |
| `category` | Yes | Which category it goes in |
| `url` | Yes | Where the **Open** button goes |
| `description` | Recommended | One short sentence |
| `tag` | No | Small label with a coloured dot |
| `picture` | No | The card's line drawing |
| `site` | No | A second link, shown as a **Site** button |
| `label` | No | A grey pill next to the title, e.g. "Archived" |
| `meta` | No | The grey line under the title (normally the web address) |
| `button` | No | Change the **Open** button's text |
| `copy` | No | `true` turns the button into **Copy**, for file paths browsers won't open |

**Colours:** blue, purple, green, orange, yellow, grey, red, pink, teal.

**Pictures:** apps, board, book, browser, building, calculator, calendar, cap, chart, chat, check, chip, clock, cloud, code, doc, door, folder, form, game, gauge, glass, globe, keyboard, mail, map, megaphone, music, pen, people, person, phone, repo, scales, sheet, star, video, wave.

Switch to banner view to see them all on your cards.

## Questions

**Can I put private links in it?** A GitHub Pages site on a free account is public, and so is a public repo. Anyone with the address can see your links, though they still need their own login to open anything behind a sign-in. If that bothers you, keep your copy on your computer instead of GitHub Pages.

**Why does my local folder link copy instead of open?** Browsers block web pages from opening files on your computer, so those cards use `copy: true`. Paste the path into File Explorer or Finder.

**Can I have more than one dashboard?** Yes. Make a new repo from the template for each one, and give each a different `storageKey`.

## Licence

MIT licensed. See [LICENSE](LICENSE). The page design follows GitHub's Primer design system and its colour scale; no Primer files are bundled.

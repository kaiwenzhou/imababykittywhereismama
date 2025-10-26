# i am a baby kitty where is mama

an interactive choose-your-own-adventure game where you play as a baby kitty looking for mama.

## play the game

live demo: [imababykittywhereismama.com](https://imababykittywhereismama.com)
github pages: [kaiwenzhou.github.io/imababykittywhereismama](https://kaiwenzhou.github.io/imababykittywhereismama)

## features

- minimal, emoji-based design
- 10+ different endings to discover
- branching narrative with meaningful choices
- mobile-friendly, responsive layout
- smooth scene transitions
- single-page app, no reloads

## game stats

- 30+ unique scenes
- 10 unique endings
- multiple story paths
- 100% baby kitty cuteness

## tech stack

- vite
- vanilla javascript
- css3
- deployed on github pages

## local development

```bash
# install dependencies
npm install

# run dev server
npm run dev

# build for production
npm run build

# preview production build
npm run preview
```

## project structure

```
├── index.html          # main html file
├── main.js            # game engine & logic
├── scenes.js          # all game scenes & story data
├── style.css          # styles & responsive design
└── vite.config.js     # vite configuration
```

## adding new scenes

scenes are defined in `scenes.js`. each scene has:

```javascript
'scene-id': {
  id: 'scene-id',
  emoji: '😺',
  text: 'scene description',
  ending: 'optional ending text',
  choices: [
    { text: 'choice text', next: 'next-scene-id' }
  ]
}
```

## credits

inspired by [catch your bus](https://tiffanyq.github.io/catch-your-bus/)

## license

MIT

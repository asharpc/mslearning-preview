# MS Learning App

Student app preview in React (Vite).

```bash
npm install
npm run dev      # work on it
npm run build    # one file: dist/index.html
```

| Where | What |
| --- | --- |
| `src/data.js` | Courses, chapters, tasks and questions (samples) |
| `src/store.jsx` | Shared state: course, premium, home view, tasks |
| `src/screens/` | One file for each screen |
| `src/ui.jsx` | Shared parts: icons, buttons, rows, menus |
| `src/styles.css` | Colours and layout |
| `src/DemoPanel.jsx` | The box beside the phone. Demo only |

There is no backend. Sign-in, video, chat and payment are simulated.
Choices are kept in the browser (`localStorage`).

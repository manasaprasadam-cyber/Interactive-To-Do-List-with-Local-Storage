# InternCircle Project 02 — Interactive To-Do List with LocalStorage

A responsive task manager built according to the InternCircle Project 02 learner guide.

## Features
- Add tasks using the Add task button or Enter key
- Mark tasks as completed or active
- Delete individual tasks
- Filter tasks: All, Active, Completed
- Clear all completed tasks
- Live remaining-task counter and completion percentage
- Persist tasks in browser LocalStorage after refresh
- Ignore blank task input and safely display task text with `textContent`
- Handle invalid LocalStorage data without crashing

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage

## How to run
1. Extract the ZIP file.
2. Open the `interncircle_project_02_todo` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Add a few tasks, mark some completed, and refresh the page to verify persistence.

No installation or backend server is required.

## How data is saved and loaded
The app keeps task objects in one JavaScript array. Each task contains an `id`, `text`, and `done` property. The `saveTasks()` function converts the array to JSON using `JSON.stringify()` and stores it in LocalStorage. At startup, `loadTasks()` reads the saved JSON using `JSON.parse()` inside a `try/catch` block. The app then renders the current array in the page.

## Project files
- `index.html` — page structure and accessible controls
- `style.css` — responsive layout and visual styling
- `app.js` — task state, DOM updates, event listeners, filters and LocalStorage
- `README.md` — setup and project explanation

## Before submitting
- Run the app in your browser.
- Add tasks, complete tasks, delete tasks and test each filter.
- Refresh the page and confirm tasks remain.
- Check the remaining counter and Clear completed button.
- Upload the extracted source folder to GitHub or Google Drive and share the live app/code links as requested by InternCircle.

**Note:** LocalStorage is browser- and device-specific. Tasks are not synced between devices.

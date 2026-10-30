# AGENTS.md

## Project overview

This repository is a JavaScript learning course organized by lesson folders such as `class1/`, `class2/`, `class11/`, etc. Each folder is usually a self-contained exercise or example, and most files are plain JavaScript meant to be run with Node.js.

For project background and lesson context, see [README.md](README.md).

## Working conventions

- Keep changes small and scoped to the lesson folder being edited.
- Prefer plain JavaScript and minimal dependencies; this repo is not a framework app.
- Respect the educational structure: lesson code is often intentionally commented and uses examples instead of production-style abstractions.
- Avoid introducing build tooling, package managers, or large refactors unless the task specifically requires it.

## How to run and validate code

- For most lesson files: run them directly with Node, for example:
  - `node class1/index.js`
  - `node class11/inde.x.js`
  - `node class3/exercise/index.js`
- For browser-based examples, prefer opening the HTML file in a browser or serving the folder with a simple local static server, if needed.
- There are no project-wide automated tests in this repository by default, so validation is usually by directly executing the relevant script and checking its output.

## File organization patterns

- `classN/` directories are independent lesson units.
- `index.js` commonly contains the main lesson example for that class.
- Exercise folders may contain a small sub-project with its own `index.js`.
- Some files intentionally contain commented-out examples and notes; do not treat these as broken code unless the active example is being modified.

## Guidance for AI coding agents

- When asked to modify lesson code, focus on the relevant class folder and preserve the lesson’s educational intent.
- When creating or fixing examples, prefer simple, readable JavaScript that matches the surrounding style.
- If the task is conceptual rather than implementation-heavy, explain the JavaScript behavior clearly without changing unrelated lessons.
- Keep file names, folder names, and example structure aligned with the course organization unless a task explicitly asks for a rename or restructuring.

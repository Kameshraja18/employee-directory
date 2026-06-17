# Employee Directory

A responsive employee directory built with only HTML, CSS, and JavaScript.

## Features

- Employee cards with name, designation, department, and image
- Search by employee name
- Filter by department
- Sort by name A-Z
- Responsive layout for mobile, tablet, and desktop
- Local JavaScript data array with 15 employees
- Employee photos loaded from remote avatar URLs with a local SVG fallback

## How to Run

### Option 1: Open directly

1. Open `index.html` in your browser.
2. Use the search, filter, and sort controls.

### Option 2: Use a local server

If you prefer serving the files locally, run any static server from this folder. For example:

```bash
npx serve
```

or use the Live Server extension in VS Code.

## Project Structure

- `index.html` - page structure
- `styles.css` - responsive styling
- `script.js` - data, filtering, sorting, and rendering logic

## Notes

- No frameworks or external UI libraries are used.
- Employee avatars are generated locally as inline SVG images.
- The app prefers remote profile images and falls back to generated avatars if an image fails to load.

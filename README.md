# 2048 — Browser Game

A simple, colorful implementation of the 2048 game in plain HTML/CSS/JavaScript.

## Features
- 4x4 grid, classic 2048 rules
- Keyboard controls (arrow keys)
- Score tracking
- Colorful tile styles (CSS classes `.x2`, `.x4`, ...)

## Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- (Optional) Python 3 for a quick local HTTP server or VS Code with Live Server extension

## Installation
1. Clone or download this repo:
   - git:
     ```
     git clone https://github.com/Megh2507/2048_game.git
     cd 2048_game
     ```
   - Or download the zip and extract to a folder, then open that folder.

## Running the game

Option A — Open file directly
- In Finder (macOS) or Explorer, open `index.html` with your browser.

Option B — Simple local server (recommended)
- From Terminal inside the project folder:
  ```
  cd /<your_app_path>/2048_game
  python3 -m http.server 8000
  ```
  Then open `http://localhost:8000/index.html` in your browser.

Option C — VS Code Live Server
- Install Live Server extension, open the folder, open `index.html`, click "Go Live".

## Gameplay / Controls
- Use arrow keys:
  - Left Arrow: move tiles left
  - Right Arrow: move tiles right
  - Up Arrow: move tiles up
  - Down Arrow: move tiles down
- On each valid move, matching adjacent tiles combine (2 + 2 → 4), and their value is added to your score.
- After each move that changes the board, a new "2" spawns on a random empty cell.
- Objective: reach the 2048 tile (or higher) and get the highest score.

## Implementation details (high level)
- Grid: a 4x4 2D array (`gridState`) of integers (0 = empty).
- Main flow:
  - `initGame()` — creates empty grid, builds DOM board, spawns two starting tiles, updates score.
  - `buildBoardUI()` — creates 16 `div` tiles with ids `r-c` and base class `tile`.
  - `renderTile(el, value)` — updates tile text and adds CSS class `x<value>` for styling (keeps `.tile` class).
  - Keyboard input: `document.addEventListener('keyup', ...)` maps Arrow keys to `move(direction)`.
  - `move(direction)` — performs compaction + merge on rows/columns depending on direction, returns whether the board changed.
  - `mergeRow(row)` — removes zeros, merges equal neighbors (adds points), compacts again and pads zeros.
  - `spawnTwo()` — picks a random empty cell and sets it to 2 (and updates its DOM tile).
  - Utility helpers: `copyGrid`, `gridsEqual`, `hasEmpty`, `updateBoardUI`, `updateScoreUI`.

Notes:
- Styling is controlled by `style.css`. Tile visuals depend on classes `.x2`, `.x4`, ... `.x8192`.
- Game over detection (no moves left) is not implemented — you can add it by checking for no empties and no possible merges.

## Files
- index.html — main markup
- style.css — visuals and tile color palette
- script.js — game logic and UI binding




# Time Archaeology - The Aging Webpage

An interactive, high-fidelity single-page web experience themed around an archaeological journal cataloging **The Chronos Hourglass**. Over exactly **5 minutes (300 seconds)**, the webpage slowly "ages" and degrades, transitioning from a clean, modern digital catalog into a weathered, crumbling historical parchment. 

A page reload restores the page instantly to its pristine state.

---

## Aging Mechanics (5-Minute Timeline)

As time elapses, a global `--age-progress` variable scales from `0.0` (pristine) to `1.0` (fully aged at 5 minutes). This progress drives the visual decay:

1. **Paper becomes yellow**: The clean alabaster parchment (`#fbf9f4`) interpolates into a stained, dark weathered gold (`#cfad6b`) using CSS `color-mix`. Multiple organic grit and grunge overlays fade into view.
2. **Buttons crack**: Interactive buttons display detailed crack paths (via SVG backgrounds). Once age progress exceeds 30%, the borders break into dashed lines, giving them a brittle, fractured appearance.
3. **Images fade**: The high-contrast, glowing photograph of the relic shifts to grayscale and sepia, drops in contrast, and becomes partially translucent, appearing as if the physical photograph is fading away.
4. **Fonts change**: 
   - After 50% elapsed time, titles swap from clean serifs to a distorted, eroded script, while body logs transition to an ancient handwritten-style font, and system metadata shifts to typewriter print.
   - Letters continuously widen and blur slightly to simulate ink bleeding into the paper fibers over centuries.

---

## Key Features

- **Smooth Visual Rewind**: Clicking the **Restore Time** button activates a reverse time animation, rapidly scrolling the timer and decaying styles back to zero before resuming.
- **Time Control Panel (Debug Overlay)**: Toggleable via the gear icon in the bottom-right corner, allowing developers and reviewers to:
  - Slide through the 5-minute timeline manually.
  - Pause / resume time.
  - Speed up time by `10x` to witness the decay in real time.
  - Jump directly to specific milestones (Pristine, 1 Min, 3 Min, Aged).
- **Responsive Design**: Designed to fit desktop monitors and mobile devices seamlessly.

---

## File Structure

```text
Time Archaeology/
├── assets/
│   └── (Generated images and assets)
├── README.md           # Project documentation
├── index.html          # HTML5 scaffolding & journal entries
├── index.css           # Styling rules, transitions, and filters
├── index.js            # Timer loop, UI updates, and rewind actions
└── hourglass.png       # Generated relic photograph
```

---

## Getting Started

To run this project locally, simply open the `index.html` file directly in any modern browser:

### Option A: Open File Directly
Double-click `index.html` in your file explorer or drag and drop it into a browser tab.

### Option B: Local Server (Recommended for testing)
Host the directory using a simple local server. For example:

```bash
# Using Python
python -m http.server 8000

# Using Node.js / npx
npx http-server -p 8000
```
Then navigate to `http://127.0.0.1:8000` in your browser.

# Web-Library

Web-Library is a lightweight collection of copy-pasteable HTML, CSS, and JavaScript UI snippets built for fast prototyping without frameworks or build tools. Each study stays self-contained with scoped styles and plain DOM scripts so you can test and drop it straight into real projects.

## Whats inside

- **Toggle squash**: elastic switch knob with overshoot and squash state
- **Hold to confirm**: pointer-driven fill progress bar before action completes
- **Magnetic button**: cursor pull effect with inner label offset
- **Tab pill glide**: sliding active indicator synced to button width and position
- **Button to progress**: morphs from pill button to percentage bar and back
- **Origin aware menu**: dropdown anchored to its trigger with outside-click close

## Usage

Open `index.html` locally or serve it from GitHub Pages. Filter cards with the search box, test interactions inside each preview frame, and click **Copy** to grab the standalone `#anim-*` markup.

## Author

Seyam — [seyam.me](https://seyam.me)

## Features

- Zero external dependencies, frameworks, or bundlers
- Scoped `#anim-*` CSS blocks to prevent style leaks
- IIFE-wrapped scripts so cards do not collide in global scope
- Live search filtering across card titles
- Automatic visible-to-total counter updates
- One-click clipboard copy with visual feedback state
- Empty-state message when no snippet matches
- Responsive 3-column, 2-column, and 1-column grid layout
- Centered and full-width preview slot support
- Clean monochrome and blue surface styling
- Keyboard-friendly native buttons and search input

## Setup

Download or clone the repository:

    git clone https://github.com/your-username/Web-Library.git
    cd Web-Library

Open `index.html` in a browser, and pull updates later with:

    git pull origin main

To add a snippet, paste another `<li>` inside `#widgetGrid` with `.row`, `.copy-btn`, and `.preview`.

## My Idea

I wanted a personal reference sheet of motion details that actually felt good to click, without digging through heavy component libraries or bloated demos. Keeping each widget isolated makes it easy to reuse code across portfolio builds and hardware web tools.

## AI Usage

The AI usage is for searching about animations and fixing js. The animations came from online sites, not Ai. And AI use is under 5%.

## Struggles

The hardest part was keeping the outer page clean without letting visual tweaks bleed into the individual `#anim-*` previews or break flexbox centering. Balancing fixed-height cards, overflow clipping, and responsive widths took a few passes.

## Demo

For watching the demo, go to - https://tanzil-alam.github.io/Web-Library/

## Image

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/d3d1e25f-396a-4728-8203-fe6d2568581b" />


## Thank you

Thanks for checking out the repo and taking time to review it. Bye for now.

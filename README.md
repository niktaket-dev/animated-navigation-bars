# Animated Navigation Bars

**Nikta Ketabchi · 01 / UI Motion**

[Try the interactive demo](https://niktaket-dev.github.io/animated-navigation-bars/)

How does a small change in motion affect the way you follow a selection?
I kept the same five icons in each row and tried three ways to highlight the active item.

| Interaction | What to watch for |
| --- | --- |
| Stretch & Slide | The marker widens as it moves and returns to a circle. |
| Spotlight | A beam of light follows the selection from the top edge. |
| Floating Indicator | The selected icon lifts above the bar and settles into place. |

<img src="preview.jpg" width="420" alt="Three translucent navigation bars on a warm charcoal background">

## Try it

Open `index.html` in a modern browser. Tap any icon or press Tab and then Enter or Space.
Each row works independently. This is a motion prototype, so the icons change selection without opening new pages.

## Implementation

- HTML and inline SVG define the controls.
- CSS handles the glass surface, layout and focus indicators.
- JavaScript animates the selection with requestAnimationFrame and respects reduced motion preferences.

No build step or external dependencies.
DM Sans is included under the [SIL Open Font License](DM-Sans-OFL.txt).

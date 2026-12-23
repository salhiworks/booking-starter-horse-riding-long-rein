# Long Rein: the design

**Hollin Moor Riding**, private riding lessons on the edge of a moor in North Yorkshire. The business is invented.

## The idea

Distance. A first lesson is mostly about somebody walking at the horse's head and slowly giving you more rope, so the page gives everything room: a wide fog, a small rider and one long level line. The line starts as the horizon and never quite leaves. It is what the header stands on, what the lesson is told along, how the way to the yard is drawn, and what the booking steps move along.

## Colours

| Token | Value | Role |
|---|---|---|
| `--paper` (fog) | `#E6E8E3` | The page, and the exact colour of the fog in the photographs |
| `--ink` | `#1F2B20` | Headings, names, prices |
| `--soft` / `--muted` | `#35432F` / `#55624F` | Reading text, and small text on fog only |
| `--dark` (loden) | `#2C3A2C` | The horizon line, the browser icon |
| `--hay` (wet hay) | `#C9BD94` | The price list, the booking summary |
| `--accent` (saddle) | `#8F5226` | Book, the measuring stick. The owner can change it |

The photographs were graded to the fog, so their skies end in the page without an edge. That is why the page colour is not a free choice.

## Type

- **Sorts Mill Goudy**, roman and italic, one weight. The roman states, the italic finishes the thought. Never bold, never in capitals.
- **Ysabeau** for everything that is read, 17 px and up for sentences. Only the upright is loaded: anything slanted is set in the Goudy italic.
- Figures are lining figures everywhere, so prices, times and heights stand level.

## Composition

1. **First screen.** The horizon lies three quarters of the way down. Above it fog and the headline, below it grass and the practical part. Each word of the headline is a shade nearer than the last, the way things come out of fog. The header stands on the horizon and stays at the top once you pass it. On narrow or squarish screens, and with a long business name, it starts at the top, because the links would run into the man's coat. On phones the headline takes three steps towards the horse.
2. **The lesson.** Six moments with photographs of different heights, all standing on one line that scrolls sideways.
3. **On the ground.** One hand on one neck, edge to edge. The only close picture at full width.
4. **The horses.** One photograph, three horses, one scale, and a stick you slide to your own height.
5. **Prices** on hay, two columns, dotted leaders. **Weather** on the tack room wall, with what to wear written over the pegs it hangs from.
6. **Questions** as plain lines. **Book** from the saddle, with the next free first lesson. **Visit** with the lane and its five landmarks. The footer is a grazing horse and Monday off.

## Signature

The ground line in `Lesson.tsx`. Between the photographs it becomes a five-bar gate, a body brush, a girth strap, the four even beats of a walk, the two beats of a trot and a coiled rope. Every drawing enters and leaves at the same height, so it is one unbroken line. The button is the same strap: a point, two holes, and it goes up one hole under the pointer.

## Motion

Very little. The strap tightens, underlines shorten, the header's line grows to full width when it reaches the top. The stick moves only when a hand moves it. Nothing waits for scrolling to appear.

## What not to do

- No shadows, rounded corners, cards or labels over headings.
- Do not change `--paper` without grading the photographs again.
- Do not put a picture on the first screen whose horizon lies elsewhere. The numbers in `src/styles/tokens.css` are measured on the two pictures.
- The stick is only true for the photograph it was measured on (`MEASURED` in `Horses.tsx`). With another picture the line across the horses is left out, the stick lies under the picture and the three sentences still answer.
- Horse people look at the tack first. Check legs, girth, bridle, reins and the helmet's harness before you use a picture.
- No galloping silhouettes, horseshoes, rosettes or script lettering.

## Review rounds

**First screen, two rounds.** The rider was too large and the line ran through the horse's legs; on phones the button wrapped. The picture became smaller and further away, the line now stops where the horse's own ground begins.

**Round 1, whole page.** Weakest: the lesson's text squeezed beside its heading, seams where photograph skies met the page, line weights that differed by a pixel, a heading behind the horses, a title wider than the screen. Skies fade into the page, every line is 2 px, the headings got their own rows.

**Round 2, page and booking window.** Weakest: the booking window looked like any form. It got the line with its strap marker, ruled inputs, the hay summary and the grazing horse at the end. The horse was below the fold at first; now it is seen.

**Round 3, everything moved.** The line slipped by a pixel on zoomed screens, the bay was cut off on tablets, a fade ate the walk photograph's hooves. All three fixed.

**Round 4, long names and every width.** Weakest: at 1024 px the links crossed the man's coat, a long business name covered the menu on phones, the price list used a slant the browser had made up, tablets had too much bare wall, and a demo showed a pale strip under the grass. All fixed.

Score after round 4: 9/10. Weakest point: on phones the three horses do not fit on one screen, so the comparison of heights, which is the best moment of the page on a desk, happens one and a half horses at a time.

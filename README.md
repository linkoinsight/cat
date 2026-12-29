# Cat and cucumbers

**[Play it in your browser](https://linkoinsight.github.io/cat/)**, on a computer or a phone. A cat, some fish, a cardboard box, and cucumbers with a grudge. Six levels. The last one is big.

[![An orange cat with its fur on end runs from a giant grumpy cucumber](share.jpg)](https://linkoinsight.github.io/cat/)

## How it was made

There was a doodle in Paint that nobody had even saved:

![The doodle: an orange cat, three planks, three angry cucumbers, four fish and a cardboard box with a heart](source/The%20drawing.png)

And a few words, said out loud to [Windfall](https://github.com/linkoinsight/windfall), a free assistant for Windows 11:

> Hey Windfall, turn my drawing into a game. The cat is scared of cucumbers.

14 minutes later it was this game. Windfall saved the drawing, cut out the cat, the fish, the cucumbers and the box, and made the game out of those very lines. The first level is the drawing exactly as it was drawn. The scared cat that jumps higher, the cucumbers that rain, roll and creep up when you look away, and the giant one at the end were its own ideas. Then it wrote a robot player that finished all six levels.

A second request made the version for a phone held upright, in 9 minutes: a closer look at the cat and big buttons for your thumbs.

Windfall ran the job on Claude Opus 5.6, through the Claude Code that was already on the computer. No person has written any of the code.

## What is in `source`

- `The drawing.png` is the doodle.
- `cut.py` cuts the pieces out of it, into `sprites.json`.
- `rules.js` holds the levels and the rules, `draw.js` the drawing and the sounds, `show.js` the rest. `build.py` puts it all in one file.
- `solve.js` and `solve.py` are the robot player, `plans.json` the way it won.

## Licences

- The game and the doodle: MIT, see [LICENSE](LICENSE).
- Letters: [Gochi Hand](https://fonts.google.com/specimen/Gochi+Hand) (SIL Open Font License, see `source/font-licence-OFL.txt`).

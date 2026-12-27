# The universe that sprouts by itself

409,600 random particles, ten small things they can do, and starlight. In 99 of 200 universes a string of 16 particles that copies itself appears, though nobody put one in.

- `page.html`: the interactive page, in Vietnamese. `parts/` and `build.py` make it again; `python build.py --check` only compares.
- `engine.js`: the model in JavaScript. `node checks.js` compares it with recorded checksums, and `node checks.js new 201 205` runs universes nobody has seen.
- `uni.h`, `b.c`: the same model in C, many times faster. `gcc -O2 -o b b.c -lm`, then `./b 1 0`.
- `runs-200.txt`: universes 1 to 200 under the usual rules.
- `runs/`: the same with one thing changed, 48 universes each. `extra/`: closer looks at 20 universes, with the programs that made them (`gcc -O2 -I.. -o arena arena.c -lm`).

One line is one universe. `root` is 0 when nothing took hold, `peak` is the largest share covered, `sum` is the checksum.

| File in `runs/` | What was changed | Sprouted |
| --- | --- | --- |
| (`runs-200.txt`) | nothing | 99 of 200 |
| `light0`, `light01`, `light025`, `light05`, `light2` | starlight 0, 1/10, 1/4, 1/2, double | 0, 0, 6, 14, 38 of 48 |
| `rad0`, `rad1e-4`, `rad3e-3`, `rad1e-2`, `rad3e-2` | radiation none, 1/10, 3 times, 10 times, 30 times | 5, 10, 22, 15, 0 of 48 |
| `banboth` | both ways of copying a particle forbidden | 0 of 48 |
| `ban7`, `ban8` | only `.` or only `,` forbidden (the two ways of copying) | 2, 18 of 48 |
| `ban9`, `ban10` | `[` or `]` forbidden (starting or repeating a loop) | 30, 0 of 48 |
| `ban1` to `ban6` | `<` `>` `{` `}` `-` `+` forbidden, in that order | 33, 6, 18, 15, 18, 10 of 48 |
| `R0`, `R1` | cells meet cells anywhere, or only the 8 next to them (usual: 2 away) | 33, 13 of 48 |
| `flat`, `flat0` | all particles alike at the start, with and without radiation | 22, 0 of 48 |
| `sow` | nine self-copying strings put in at the start | 48 of 48 |
| `sowlight01`, `sowlight025`, `sowrad1e-2`, `sowrad3e-2` | the same with starlight 1/10, 1/4, or radiation 10 or 30 times | 35, 46, 44, 0 of 48 |
| `nudge` | one particle of 409,600 changed, 8 universes, 8 tries each | 31 of 64 |
| `W40`, `W80` | smaller worlds. Not a clean comparison: starlight becomes denser too | 7, 15 of 48 |

With 48 runs, differences below about 20 percentage points can be chance.

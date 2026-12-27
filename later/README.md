# Material for phase 1

Not part of the project yet. `tools/check.py` does not look at this folder.

- `H-0001-view/page.html`: the interactive page that `model.js` in H-0001 comes from. In Vietnamese.
- `H-0002-self-sprouting/`: a small universe in which strings that copy themselves can appear.
  - `page.html`: the interactive page, in Vietnamese, with the JavaScript engine inside.
  - `uni.h`, `b.c`: the same engine in C. `gcc -O2 -o b b.c -lm`, then `./b 1 0` runs universe number 1.
  - `runs-200.txt`: 200 recorded runs. The last field, `sum`, is a checksum: the same universe gives the same one on another computer. Universes 1 to 24 were rerun on 27 December 2026 and all matched.
- `UNG-VIEN.vi.md`: 40 candidate hypotheses, none registered, in Vietnamese.
- `from-zero/`: the model "the universe from zero", with its page and checks.
- `galaxy-seeds/`: the particle simulation behind the pictures of a video. Needs numpy, scipy and numba.
- `analyses/`: two written analyses, in Vietnamese.

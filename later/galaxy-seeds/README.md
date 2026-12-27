# Seeds of galaxies

A particle model of gravity in an expanding universe: tiny ripples grow into filaments and clumps. It was written to draw the pictures of a video and has never been compared with real data.

- `python nbody.py test` runs a small universe in about ten seconds and prints how dense its densest spot becomes. `main` is the large one, 2.9 million particles, and wants a strong computer.
- Needs numpy, scipy and numba, which the rest of the project does not.
- Results go to the computer's temporary folder, or to a folder named after `test`.
- The input numbers (`OM`, `OL`, `NSPEC`, `h`, `SIG8`) are the usual ones for the standard model, set at the top of the file.

# The universe run to infinity

The page that `model.js` in H-0001 comes from: a network of 676 lumps of matter, followed until nothing happens any more.

- `page.html`: the interactive page, in Vietnamese.
- `parts/`: the same page in five pieces. `model.js` is the expansion of space, `net.js` the network, `uni.js` the eras from stars to black holes, `ui.js` the buttons and drawing.
- `python build.py` joins the parts into `page.html` again. `--check` only compares.
- `node checks.js 0`, `1` and `2`: same seed gives the same universe, nothing is lost in 49 settings, a touch changes only what comes after. About ten seconds each.

Only `model.js` has been tested against real data. The network and the eras rest on published formulas and are simplified, as the page itself says.

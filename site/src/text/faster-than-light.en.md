**In one minute.** Your finger is over Send when a reply pops up: “Cancel.” Could it be the answer to the very message you’re about to send? Sending faster than light wouldn’t be enough on its own. Suppose you could choose what to send, and a friend flying away could answer just as fast by the clocks aboard the ship. With the right speeds and directions, the reply could reach you in your own past. Nobody has sent a message that way.

Imagine you press Send anyway. The clock on your desk puts the reply more than three seconds **before** you pressed the button.

Two people moving past each other can disagree about which of two things happened first, if they happened far apart. But the reply appeared and you pressed Send at the same desk. One clock recorded both. How could a disagreement about distant clocks lead to that?

## Why light sets the pace

Stand on a platform as a train glides past. How fast does a flash of light go past you? In a vacuum, meaning empty space, the answer is exactly [299 792 458 metres per second](https://physics.nist.gov/cgi-bin/cuu/Value?c). We call that speed `c`. The number is exact because we use it to define the metre. The definition doesn’t explain the surprise: a passenger on the train measures the very same speed for the flash.

Put two mirrors on the train, one directly above the other, and send a flash up from the lower mirror. Count a tick each time it goes up and back. The passenger traces a straight path up and down. From the platform, the top mirror is moving sideways while the light is on its way. The light takes a diagonal path to meet it, then another diagonal to get back.

You measure a longer path than the passenger does. At the same speed that means more time per tick. For example, let the train go at 3/5 of light speed. While the passenger counts 4 seconds, platform clocks count 5.

**Derived.** The theory that describes motion here, where we can ignore gravity, is special relativity. The same factor that stretches a tick also tells us how much energy a moving spaceship has compared with when it’s at rest. At the train’s speed the ship has 5/4 of its energy at rest.

Try to push a ship with mass up to light speed from below. The closer you get, the more energy it takes. No finite amount will get you all the way. In glass, light can travel more slowly. You can overtake it there and still stay below the limit in empty space.

### Where it comes from: the longer tick and the ship’s energy

Use a light-second for distance: the distance light travels in one second in a vacuum. That makes its speed 1 light-second per second. For the example, set the mirrors 4 light-seconds apart. The passenger times the upward trip at 4 seconds. Try 5 platform seconds: the train moves `5 × 3/5 = 3` light-seconds sideways while light goes 5 light-seconds. This works because the height stays the same and the sides of a right triangle obey Pythagoras: `4² + 3² = 5²`. Doubling both times for the round trip leaves their ratio at `5/4`.

For any train speed `v` below light speed, call the passenger’s time for one leg `T` and the platform time `t`. Multiply speed by time for each side. The height is `cT`, the base `vt` and the diagonal `ct`. Taking the same light speed and unchanged height as given, `(cT)² + (vt)² = (ct)²`. Subtract the base squared and divide by `c²` to get `T² = t²(1 − v²/c²)`. Taking the positive square root gives the stretch factor `t/T = 1/√(1 − v²/c²)`.

The triangle alone doesn’t give energy. We take from special relativity that a ship of mass `m` has energy `mc²` at rest and that its total energy `E` at speed `v` is that amount times the stretch factor: `E = mc² / √(1 − v²/c²)`. At `v/c = 3/5` the divisor is `√(1 − 9/25) = 4/5`. Dividing by it multiplies by `5/4`. As the speed ratio approaches 1, the divisor approaches zero and the energy grows without bound.

## Which clocks say what happened first?

To time a message, put a clock beside the sender and another beside the receiver. Read each where the action happens. If you watched the receiver through a telescope instead, you’d have to allow for the time the light took to reach you.

Line the track with clocks and rulers. The train carries a row of its own. Each row gives a way to record where and when something happens, called a **frame of reference**. Here each row moves in a straight line at constant speed relative to the other.

How do you set a whole row of clocks alike? Send a flash to the next clock and reflect it back. The distance between the two clocks stays fixed. Allow half the round-trip time each way, so the far clock should read halfway between the sending and return times when the flash strikes the mirror.

Both crews do this. Now ask everyone along the track to write down the reading on the passing train clock **at the same time by the track clocks**. The readings along the train won’t match. Let the passengers do the same by train time and they’ll find the track clocks out of step too.

To see why, put a lamp halfway along the train. It flashes towards both ends. On board, the light has just as far to go each way, so it reaches both ends together. By the track clocks, the rear moves towards the place where the flash went off while the front moves away. The light reaches the rear first. The two crews mean different things by “at the same time”, even after allowing for the light’s travel.

Can this change the order of events? Only if the places are so far apart that even light couldn’t get from one event to the other in the time available. Physicists call that separation **spacelike**. If light or anything slower can make the trip in time, all such frames agree on the order. For an ordinary message, everyone puts the cause, sending, before the effect, receiving.

## A reply more than three seconds early

An sits at her desk. Bình flies to the right at 3/5 of light speed. Give each a row of clocks and distance marks like the ones on the railway. The numbers are made up for this calculation.

An’s desk marks position 0, with larger numbers to the right. Measure distances in light-seconds, the distance light travels in a second. When An sends, her desk clock reads 0. One clock in Bình’s row passes her desk just then. Give it position 0 in his row and set it to 0 seconds too. Bình himself can be far away. The clock he carries never has to meet hers.

Give An a machine that sends a message 4 times as fast as light by her clocks. Choose Bình’s starting place so the message catches him at the 20 light-second mark. An’s row records a travel time of 5 seconds. A flash sent alongside the message would take 20 seconds to reach that mark, by which time Bình would have moved on.

What time did the clock **beside Bình** record? It read −8¾ seconds. The minus sign means that his row puts the arrival before the sending at 0. To work out his time, we need both An’s time of 5 seconds and her position mark of 20 light-seconds. That dependence on position is how the disagreement about “at the same time” shows up in the calculation. The rule for converting the readings is called the Lorentz transformation.

[Read the two entries in each row of clocks](#figure-clocks)

### Where it comes from: 5 seconds in An’s row, −8¾ in Bình’s

In these units `c = 1`. An’s machine covers 4 light-seconds each second, so `20 ÷ 4 = 5` seconds. To change rows we need both the time and the position. Call An’s readings `t` and `x`, and Bình’s `t′` and `x′`. The little marks mean “in Bình’s row”.

Here’s how to get the conversion. Take steady motion and no special place or time for granted. With the two rows sharing the same 0 for position and time, assume each new reading is a sum of fixed multiples of the old readings. Bình’s zero mark moves to `3t/5` in An’s row. Subtract that position and allow a change of scale: `x′ = A(x − 3t/5)`. Write the clock rule as `t′ = Bt + Cx`. We need the three multipliers `A, B, C`.

Send light right from the shared zero. It goes one distance unit per second in both rows, so `x = t` and `x′ = t′`. Substitute and divide by `t` away from the shared zero to get `B + C = A(1 − 3/5)`. Light to the left gives `x = −t` and `x′ = −t′`, so `B − C = A(1 + 3/5)`. Add the equations and halve the result to get `B = A`. Subtract the second from the first and halve the result to get `C = −3A/5`.

After 5 seconds in An’s row, Bình’s zero mark has moved 3 units. Its clock has advanced 4 seconds by the mirror calculation. So `4 = A(5 − 3 × 3/5) = A × 16/5`, giving `A = 5/4`. The two rules are `t′ = (5t − 3x)/4` and `x′ = (5x − 3t)/4`.

At the ship, the time correction inside the brackets is `3 × 20/5 = 12` seconds. That’s more than the 5 seconds on An’s clocks. The position correction is `3 × 5/5 = 3` light-seconds. Subtract each correction before multiplying by the common factor: `t′ = (5/4) × (5 − 12) = −35/4` seconds and `x′ = (5/4) × (20 − 3) = 85/4` light-seconds. Group the quarters in fours: 35 quarters make 8¾, and 85 quarters make 21¼.

---

That’s only the outward trip. To get a loop, give Bình his own machine. He answers immediately, sending to the left at 4 times light speed **by his own clocks**.

Imagine riding with Bình. His ship stays put. An’s desk moves left. When he replies, he’s at the 21¼ light-second mark and the desk is at 5¼, a gap of 16 light-seconds. The reply has to chase the desk. Each second the reply travels 4 light-seconds while the desk gets another 3/5 of a light-second away. The chase takes a little under 5 seconds.

[Follow the reply from the ship](#figure-chase)

That’s short enough to finish the chase before Bình’s clocks reach 0. At the desk, An’s own clock reads −55/17 seconds. The reply is **more than three seconds early**. Bình could even wait a little before answering. Neither clock has to run backwards.

### Where it comes from: the gap and the time on the desk clock

In Bình’s row the desk moves left past position 0 at time 0, so `x′ = −3t′/5`. At the instant of the reply, An’s position is `−3 × (−35/4)/5 = 21/4`, or 5¼. Subtract that from Bình’s position to get `85/4 − 21/4 = 16`.

Each second the gap shrinks by `4 − 3/5 = 17/5`. Divide the gap by that gain: `16 ÷ (17/5) = 80/17` seconds. That’s less than 5 because `80 < 85`. Add the travel time to the departure time: `−35/4 + 80/17 = (−595 + 320)/68 = −275/68`.

At An’s desk `x = 0`, so the clock rule reduces to `t′ = 5t/4`. Divide by the stretch factor: `t = (−275/68) × 4/5 = −55/17` seconds. Since `55 = 3 × 17 + 4`, the reply beats the request by 3 seconds and a further 4/17 of a second.

If Bình waits, add the wait to his departure time. The desk keeps moving, so add 3/5 of a light-second to the gap for each second he waits. Then repeat the same division, addition and clock conversion.

---

Now let Bình always answer a request with “Cancel.” An sends only if she hasn’t received a cancellation. If she sends, the reply stops her. If she doesn’t, what made Bình reply? This puzzle goes by the name [tachyonic antitelephone](https://doi.org/10.1103/PhysRevD.2.263).

Change just one rule. However the sender moves, require every signal to go forward in time by An’s clocks and measure both speeds in her row. At 4 times light speed the reply now takes another 5 seconds and arrives at 10. That solves the puzzle here at a price: for these signals, An’s frame has a special status.

[Change the speeds or the rule for replying](#figure-main)

### Where it comes from: 10 seconds and the other slider settings

An’s desk stays put in her row. Under the changed rule each leg takes `20 ÷ 4 = 5` seconds, giving `5 + 5 = 10`. With the ship at rest the two rows also give the same answer.

For other settings, divide the percentages by 100. Call the signal speed `u` and the ship speed `v` in light-seconds per second. Keep the meeting at `x = 20`, so `t = 20/u`. If An sets both speeds the return takes another `20/u`.

If each sender uses their own clocks, repeat the conversion above with `v` instead of `3/5`. Call the mirror factor `g = 1/√(1 − v²)`. At the ship `t′ = g(t − vx)` and `x′ = g(x − vt)`. The desk is at `−vt′`, so the gap is `x′ + vt′`. Divide by the gain per second `u − v`. Add that duration to the ship’s departure time and divide by the mirror factor for the desk reading: `(t′ + (x′ + vt′)/(u − v))/g`. This assumes an immediate reply, not a real machine.

## What could actually carry the message?

**Speculative.** Imagine a particle that already travels faster than light. Such a particle, called a tachyon, wouldn’t have to speed up through the limit like a rocket starting below it. [Feinberg](https://doi.org/10.1103/PhysRev.159.1089) described the case without interactions. How, then, would you make one carry your choice of “Send” or “Cancel”? How would it set off a receiver?

**Derived.** As the universe expands, the distance between faraway galaxies can grow faster than light travels. Picture a long tape made of short stretches, each getting longer. To find the total, add the lengths at one chosen moment on the clock we use to describe the expansion, called cosmic time. The increases add up without any galaxy overtaking a flash right beside it.

The tape only illustrates the addition. It gives An no way to send a message by making the distance grow. [Davis and colleagues](https://arxiv.org/abs/astro-ph/0310808v2) explain how we can even see galaxies that have always been receding faster than light.

Suppose An and Bình each measure one particle from a pair. Even far apart, they can get results that are closely linked. Such links can occur when the particles share a state called **quantum entanglement**.

Could An send “Cancel” by choosing what to measure? Cover An’s list of results. Whatever she chooses, the chances of each outcome on Bình’s list alone stay the same. He needs her records to sort his results into groups that reveal the pattern. Those records still have to reach him. [Peres and colleagues](https://arxiv.org/abs/quant-ph/0212023v2) discuss the wider question.

## Could we shorten the road?

A tunnel through a hill can get you there sooner without making you drive faster. Could a ship do something similar? The catch is that the proposals change how distances themselves fit together, rather than cutting through rock.

In [Alcubierre’s warp drive](https://arxiv.org/abs/gr-qc/0009013v1), space expands behind a bubble surrounding the ship and contracts ahead of it. Another proposal joins distant places by a short passage called a wormhole. Its narrowest part is the throat. If a ship can get through, the wormhole is called traversable. In either picture the ship need never overtake light passing right beside it.

Once we describe the shape of the route in maths, we can work out what would hold it in that shape. We still have to find the material. In the familiar designs even empty space won’t do. Roughly speaking, some observers would have to measure less than zero energy per unit of volume. That’s called negative energy density.

Gravity usually draws light rays together. How do you keep a wormhole’s throat open against that tendency? For the warp bubble, [Pfenning and colleagues](https://arxiv.org/abs/gr-qc/9702026v3) asked how much negative energy could last in a region under the rules of quantum physics, which describes matter and light on very small scales. Under their assumptions, the energy that design needs is physically unattainable.

[Morris and colleagues](https://doi.org/10.1103/PhysRevLett.61.1446) argue that if we could make a traversable wormhole and keep it open, we could turn it into a time machine. What might stop us?

As a traveller’s path comes close to looping into their own past, energy from quantum effects might build up until its own gravity disrupts the arrangement. That’s one possibility suggested by [Hawking’s chronology protection conjecture](https://doi.org/10.1103/PhysRevD.46.603). The argument relies on particular conditions. It doesn’t cover every possible universe.

## What experiments say

Neutrinos are particles that pass easily through matter.

**Measured.** The [OPERA](https://arxiv.org/abs/1109.4897v4) team timed neutrinos over about 730 kilometres. They reported a travel time 6½ nanoseconds shorter than the time calculated for light. A nanosecond is a billionth of a second.

How precisely could they tell the times apart? With only a limited number of observations, the estimate can vary from one set of observations to another. The team put that uncertainty, called statistical uncertainty, at 7⅖ nanoseconds before counting uncertainty from the setup. That’s larger than the difference they reported. Zero difference fits comfortably within that uncertainty. The result gives us no evidence of a way to send a message faster than light.

## What is still unknown

Could any shortcut last long enough to use, and could we control it? Would a theory that fully combines quantum physics and gravity rule out every loop in which an effect can influence its own cause?

Imagine a flash that brightens and fades in a familiar way. Suppose the brightest part, the peak of the pulse, arrives a little early. That alone wouldn’t settle the question. Could you choose at the last moment whether to send “Cancel” and have the receiver tell which choice you made? A convincing experiment would have to deliver that freely chosen message before light could get there, use independent clocks, and rule out an ordinary route.

## Limits of this page

We read only the abstracts of the papers cited here. The calculation assumes ideal transmitters and flat spacetime, meaning we leave out any bending of space and time by gravity. It tells us what follows from those assumptions. It gives us neither a transmitter design nor a measurement.

## Read next

Why can even a flash aimed outwards get trapped? Read about [black holes](/black-holes/) ([Vietnamese](/vi/black-holes/)), then explore what time itself means in [H-0003](H-0003).

---
title: Screens and taps
summary: How a screen is opened and drawn, how Back works, and how one tap handler serves every button.
---
There's one page, and every screen is drawn into its `<main>`. Three small ideas make that work.

## A route says which screen

```js
route = { v: 'lesson', id: 'g7c3', tab: 'practice' }
```

`v` names the screen; the rest is what that screen needs. **`V`** holds every screen's drawing function by name (`V.home`, `V.lesson`, …), and [[render]] calls the one named in the route.

## Opening a screen, and Back

[[go]]`('lesson', { id: 'g7c3' })` stops the old screen's timers and keypad, sets the route, **pushes it into the browser's history**, and draws. Because each screen is a history entry, the phone's back gesture, the browser's Back and the ‹ in the header all do the same thing: the browser hands back the previous route ([[core/0700-routing.js|the popstate listener]]) and it's drawn again.

Switching tabs inside a screen (Learn · Practice · Check) **replaces** the current entry instead of adding one, so Back leaves the lesson rather than stepping back through its tabs.

## One tap handler

Buttons carry their action and details in `data-` attributes:

```html
<div class="card tile" data-act="go" data-v="lesson" data-id="g7c3">
```

A single listener for the whole page finds the nearest element with `data-act` and calls `ACTS[name](details)`, here [[core/0700-routing.js|ACTS.go]] with `{ v: 'lesson', id: 'g7c3' }`. Screens are redrawn all the time, and new buttons work at once without anyone wiring them up.

| Action | From | Does |
|---|---|---|
| `go` | tiles, lists | open a screen |
| `back` | ‹, Done | go back |
| `kp` | keypad keys | type |
| `daily` | home | start daily facts |
| `lstart`, `ltab` | lessons | start practice or a check; change tab |
| `pch`, `pcheck`, `pnext` | problems | pick a choice, check it, next |
| `tstart`, `tlearned` | times tables | start practice or Master; mark as learned |
| `freveal`, `fflip` | flip cards | show the answer; knew it / not yet |

## Timers that stop

A timed screen (the Master test, the Speed Round) starts its timers through [[later]] and [[every]], and [[go]] stops them all with [[clearTimers]] on any change of screen. Leaving a Speed Round halfway doesn't leave a countdown running that would later finish a session no longer on screen.

---
title: A JavaScript primer for this app
summary: The handful of JavaScript ideas the app leans on, each shown with a line of its own code.
---
You don't need to know JavaScript well to follow this book, but a few patterns come up on almost every page.

## Short functions

```js
const $ = s => document.querySelector(s);
```

`s => …` is an **arrow function**: it takes `s` and returns what's after the arrow. `$('#fq')` finds the element with `id="fq"`, the flash card's question. The app uses `$` everywhere.

## Building HTML from strings

Every screen is drawn by building a string of HTML and putting it into the page:

```js
$('main').innerHTML = `<div class="card center">…<div class="big-num">${r.right} / ${r.n}</div>…`;
```

Strings in backticks are **template literals**: `${…}` inside them is replaced by the value between the braces, so `${r.right} / ${r.n}` becomes `18 / 20`. The student's name goes through [[esc]] first, so a `<` typed in the name can't break the page.

## Objects as records

```js
{ id: 'g6n2', t: 'Multi-Digit Division', std: '6.NS.2', learn: `…`, gen() { … } }
```

A lesson is an **object**: named values in braces. `gen() { … }` is a function stored inside it, called as `lesson.gen()`. The saved progress [[S]] is one big object too: `S.facts['mul:7:8'].b` is the box of the fact 7 × 8.

## Taking things apart

```js
const [op, a, b] = k.split(':');
```

**Destructuring**: `'mul:7:8'.split(':')` gives a list of three, and the brackets on the left name each item. From [[factQ]].

## Lists

```js
const passedN = allLessons().filter(l => passed(l.id)).length;
```

`filter` keeps the items a function says yes to; `map` turns each item into something else; `find` returns the first match; `every` and `some` ask whether all or any match. Most loops in the app are one of these.

## Saving

```js
localStorage.setItem(KEY, JSON.stringify(S));
```

`localStorage` is a small store the browser keeps for each website, on this phone only. It holds text, so the record is turned into text with `JSON.stringify` to save it, and back with `JSON.parse` to load it. Both are wrapped in `try { … } catch (e) {}` because a full phone or a private-browsing mode can refuse.

## Random numbers

```js
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
```

`Math.random()` is a number from 0 up to 1 (never 1 itself). Times the number of choices, rounded down, plus the first choice, gives a whole number from `a` to `b`. Every problem in the app starts here: [[generating-questions|How questions are generated]].

## Answering taps

```html
<button data-act="lstart" data-m="check">Start check</button>
```

Buttons don't get their own click functions. They say which **action** they want in `data-act`, and one listener for the whole page runs `ACTS.lstart({ m: 'check' })`. See [[screens-and-taps|Screens and taps]].

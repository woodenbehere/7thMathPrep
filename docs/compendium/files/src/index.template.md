---
title: The page
summary: The head, the header, the main area, the tab bar and the toast. Everything else is drawn by the script.
---
The whole page is this short, because every screen is drawn into `<main>` by the script. The build fills in the two markers.

@@ ^
**The head**: the phone-width viewport (`viewport-fit=cover` lets the page reach under a notch; the CSS adds safe-area padding back), the title and description, the theme colour for the browser bar (navy in light mode, the dark paper colour in dark mode), the settings that let iPhones and Android run it full screen from the home screen ("7thMath" under the icon), the manifest and the icons. `/*@@CSS@@*/` is where the build puts the joined stylesheet.

@@ "<body>"
**The body** has four fixed parts:

- `<header id="hdr">`: filled by [[header]] on every screen (back button, title, streak).
- `<main>`: where every screen is drawn.
- `<nav class="tabbar">`: the five tabs. Each button's `data-v` is the screen it opens; [[app/1210-start-up.js]] wires them to [[go]].
- `<div id="toast">`: the one toast, reused by [[toast]].

`/*@@JS@@*/` is where the build puts the joined script. It sits at the end of the body, so the elements above already exist when it runs.

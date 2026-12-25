---
title: Bumping the version
summary: One command to raise the version in sw.js and rebuild.
---
@@ ^
Reads the current version from `sw.js`, raises it by one (or to the number given, which must be higher), writes it back, and runs the build. Because `VERSION` is also the name of the offline cache, a new number is what makes installed copies fetch the new app.

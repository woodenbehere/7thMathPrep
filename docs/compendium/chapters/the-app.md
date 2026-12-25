---
title: What the app does
summary: The app as a student sees it: daily facts, flash cards, times tables, 52 lessons, Mixed Review, progress.
---
7thMathPrep is a practice app for one 7th grade student, built for a class in East Beauregard, Louisiana, and aligned to the Louisiana Student Standards for Mathematics. Everything stays on the phone; there are no accounts and no server.

!shot 390-light-11-sample-home | Home for the sample student

## The five tabs

| Tab | What's there |
|---|---|
| 🏠 **Home** | The greeting, **today's goal** (20 facts, or 10 lesson problems, by default), the 🔥 streak, the next lesson to do, and shortcuts |
| 🃏 **Facts** | Flash cards for + − × ÷ from 0 to 12, Times Table Mastery, the 60-second Speed Round, three bonus drills, and the 13 × 13 multiplication grid |
| 📚 **Lessons** | 20 sixth-grade review lessons in 5 units and 32 seventh-grade lessons in 6 units, plus Mixed Review |
| 📊 **Progress** | Stats, the last seven days, each unit, the grid and the 16 achievements |
| ⚙️ **Settings** | Name, daily goal, lesson lock, backup and reset |

## A day with the app

1. **Daily facts**: 20 cards, mostly × and ÷. Meeting the goal (or doing 10 lesson problems instead) adds a day to the streak. See [[flash-cards|Flash cards]].
2. **A times table**: Learn it, Practice it (12 of 13), Master it (18 of 20 in 60 seconds). See [[multiplication-practice|Multiplication practice]].
3. **A lesson**: read the Learn tab, do 10 practice problems with hints and second tries, then pass a 5-question check (4 right) to unlock the next lesson. Every problem is new each time. See [[generating-questions|How questions are generated]] and [[practice-checks-review|Practice, checks and review]].
4. **Mixed Review** before a test: 15 questions from every lesson passed.

Everything a student does is kept in one saved record; [[how-progress-is-kept|How progress is kept]] explains it.

## Why a new problem every time

Almost none of the lessons have fixed question banks (the exceptions are a few small multiple-choice lists: cross sections, statistical questions, fair samples). Each lesson has a **generator**: a short function that picks random numbers, builds a problem from them, and works out the answer, a hint and a worked solution. A student can practise a lesson as often as they like without memorising answers. That's the most interesting idea in the code, and it has its own chapter.

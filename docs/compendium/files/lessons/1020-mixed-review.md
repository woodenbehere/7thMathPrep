---
title: Mixed Review
summary: 15 test-style questions drawn from every lesson passed, and the score history.
shots: 390-light-16-sample-review
---
@@ ^
**`V.review`**: what the review is (15 questions from passed lessons, no hints, one try each), how many lessons it draws from, and **Start review**, disabled until at least 3 lessons are passed. Underneath, the last six scores, newest first.

@@ "ACTS.revgo = () => {"
**The review**: the passed lessons are shuffled and dealt out in turn for the 15 questions, so each passed lesson is used about equally (with 3 passed lessons, 5 questions each). Each question carries its lesson's name as a tag. It runs in `review` mode in [[runProblems]]: no hints, one try. The score is saved as a percentage with the date, and 90% or more gets confetti (and the Test Ready achievement).

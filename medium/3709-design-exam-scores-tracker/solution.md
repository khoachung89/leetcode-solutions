# 3709. Design Exam Scores Tracker

**Difficulty:** Medium · **Tags:** Array, Binary Search, Design, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/design-exam-scores-tracker/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a class that records exam scores at given times (times only increase from call to call) and answers queries for the total score of all exams whose time falls inside an inclusive time range.

## Idea

Because the times come in increasing order, appending keeps the list of times sorted for free. Next to it keep prefix sums of the scores. A query then becomes two binary searches: the first exam at or after `startTime` and the first exam after `endTime`; the answer is the difference of the prefix sums at those two positions.

Totals can reach about `10^14`, so C# uses `long`.

## Steps

1. `record(time, score)`: append `time` to `times` and `prefix[-1] + score` to `prefix`.
2. `totalScore(start, end)`: `lo` = first index with `times[lo] >= start`, `hi` = first index with `times[hi] > end`.
3. Return `prefix[hi] - prefix[lo]` (0 when `lo >= hi`).

## Complexity

- **Time:** O(1) per `record`, O(log m) per `totalScore`, where `m` is the number of records.
- **Space:** O(m)

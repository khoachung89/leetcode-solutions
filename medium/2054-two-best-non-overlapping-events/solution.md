# 2054. Two Best Non-Overlapping Events

**Difficulty:** Medium · **Tags:** Array, Binary Search, Dynamic Programming, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/two-best-non-overlapping-events/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each event has an inclusive time range and a value. Choose at most two events that do not share any time (the second must start strictly after the first ends) and maximise the sum of their values.

## Idea

Fix the event that happens first. Its best partner is simply the most valuable event among all events that start after it ends. If events are sorted by start time, those candidates form a suffix of the sorted list, so a precomputed suffix maximum answers "best value starting at index i or later" in O(1), and binary search finds where that suffix begins.

## Steps

1. Sort the events by start time.
2. Build `best[i]` = largest value among events `i..n-1`, with `best[n] = 0` (meaning "no second event").
3. For each event `(start, end, value)`, binary search the first index whose start is greater than `end`.
4. Update the answer with `value + best[index]`; taking a single event is covered by `best[n] = 0`.

## Complexity

- **Time:** O(n log n) for the sort and the n binary searches.
- **Space:** O(n) for the sorted copy and the suffix maxima.

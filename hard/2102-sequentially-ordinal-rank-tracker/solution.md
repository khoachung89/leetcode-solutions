# 2102. Sequentially Ordinal Rank Tracker

**Difficulty:** Hard · **Tags:** Design, Heap (Priority Queue), Data Stream, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/sequentially-ordinal-rank-tracker/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a tracker of scenic locations, each with a name and a score. Locations are added one by one, and the i-th call to the query method must return the i-th best location among everything added so far, where a higher score is better and equal scores are broken by the alphabetically smaller name.

## Idea

The rank we ask about only ever moves forward by one, so split the locations into two heaps at that rank. `shown` holds the best `i` locations (where `i` counts the queries made so far) and keeps its *worst* member on top; `rest` holds all the others and keeps its *best* member on top. The answer to query number `i + 1` is then simply the top of `rest`.

- When a location is added, it might belong among the best `i`. Push it into `shown`, then pop `shown`'s worst and move it to `rest`. The size of `shown` stays `i`, and the split stays correct.
- When a query comes, pop the best from `rest`, move it into `shown` (which now holds `i + 1` items) and return its name.

## Steps

1. Keep two heaps ordered by "better = higher score, then smaller name": `shown` with the worst on top, `rest` with the best on top.
2. `add(name, score)`: push into `shown`, pop its top, push that into `rest`.
3. `get()`: pop the top of `rest`, push it into `shown`, return its name.

## Complexity

- **Time:** O(log n) per call, a constant number of heap operations.
- **Space:** O(n) for the stored locations.

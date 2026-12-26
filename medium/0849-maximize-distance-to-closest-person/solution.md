# 849. Maximize Distance to Closest Person

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/maximize-distance-to-closest-person/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of seats is marked taken (1) or free (0), with at least one of each. Choose a free seat so that the distance to the nearest taken seat is as large as possible, and return that distance.

## Idea

The free seats form runs. Only three kinds of run exist, and each has an obvious best seat:
- a run between two taken seats at `p` and `q`: sit in the middle, distance `(q - p) // 2`;
- a run at the left wall ending before the first taken seat at `q`: sit at seat 0, distance `q`;
- a run at the right wall after the last taken seat `p`: sit at the last seat, distance `n - 1 - p`.

The answer is the largest of these, found in one pass that only remembers the previous taken seat.

## Steps

1. Keep `prev = -1` and `best = 0`.
2. For each taken seat `i`: if `prev == -1`, set `best = i`; otherwise `best = max(best, (i - prev) // 2)`. Then `prev = i`.
3. Return `max(best, n - 1 - prev)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

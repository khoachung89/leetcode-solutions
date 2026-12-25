# 3968. Maximum Manhattan Distance After All Moves

**Difficulty:** Medium · **Tags:** Math, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A walk on the grid starts at the origin and follows a string of unit moves; some moves are wildcards that we may turn into any direction. Find the largest possible Manhattan distance from the origin at the end of the walk.

## Idea

The order of the moves does not matter, only how many go each way. The fixed moves alone end at `(R - L, U - D)`, at distance `|R - L| + |U - D|`. A wildcard can always be pointed along an axis in the direction that axis already leans (any direction if it is zero), which adds exactly one to the distance. No single move can add more than one, so the answer is that distance plus the number of wildcards.

## Steps

1. Count `U`, `D`, `L`, `R` and `_`.
2. Return `|U - D| + |L - R| + count('_')`.

## Complexity

- **Time:** O(n), one pass over the string.
- **Space:** O(1).

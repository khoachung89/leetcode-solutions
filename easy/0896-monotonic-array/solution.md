# 896. Monotonic Array

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/monotonic-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an array never goes down or never goes up (equal neighbours are allowed either way).

## Idea

We do not know in advance which direction the array should follow, and the first few steps may be flat. So keep both hypotheses alive: `up` stays true while no step falls, `down` stays true while no step rises. A single rise kills `down`, a single fall kills `up`. The array is monotonic if at least one hypothesis survives.

## Steps

1. Set `up = down = true`.
2. For each adjacent pair: a rise sets `down = false`, a fall sets `up = false`.
3. Return `up or down`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

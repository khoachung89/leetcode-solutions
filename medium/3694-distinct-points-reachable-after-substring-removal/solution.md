# 3694. Distinct Points Reachable After Substring Removal

**Difficulty:** Medium · **Tags:** Hash Table, String, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/distinct-points-reachable-after-substring-removal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of moves `U`, `D`, `L`, `R` is walked from the origin after deleting exactly one block of `k` consecutive moves. Count how many different end points are possible over all choices of the block.

## Idea

Moves add up as vectors, so the end point equals the total displacement of the whole string minus the displacement of the deleted block. The total is the same for every choice, so two choices give the same end point exactly when their blocks have the same displacement. The answer is therefore the number of distinct displacements among the `n - k + 1` windows of length `k`, which a fixed-size sliding window produces in O(1) per step.

## Steps

1. Compute the displacement `(dx, dy)` of the first `k` moves and put it in a set.
2. Slide the window: add the entering move, subtract the leaving one, and insert the new `(dx, dy)`.
3. Return the set's size. (JS/TS/C# pack the pair into one number: `(dx + k) * (2k + 1) + (dy + k)`.)

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.

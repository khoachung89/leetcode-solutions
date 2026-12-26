# 2155. All Divisions With the Highest Score of a Binary Array

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/all-divisions-with-the-highest-score-of-a-binary-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 0/1 array can be cut at any of its `n + 1` positions. A cut scores the zeros on its left plus the ones on its right. Return every cut position that reaches the highest score (any order).

## Idea

Recounting both sides for every cut is O(n^2). Instead, notice that moving the cut one step to the right moves exactly one element from the right part to the left part: a 0 adds one to the score (it now counts on the left), a 1 subtracts one (it no longer counts on the right). Start at cut 0, whose score is the number of ones, and update in O(1) per step.

## Steps

1. `score` = number of ones (cut 0). Set `best = score`, `result = [0]`.
2. For each index `i`: add 1 if `nums[i]` is 0, otherwise subtract 1. This is the score of cut `i + 1`.
3. If it beats `best`, reset `result` to `[i + 1]`; if it ties, append `i + 1`.
4. Return `result`.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1) besides the output.

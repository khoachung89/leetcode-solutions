# 3703. Remove K-Balanced Substrings

**Difficulty:** Medium · **Tags:** String, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/remove-k-balanced-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A block of exactly `k` opening brackets followed by exactly `k` closing brackets keeps being cut out of a bracket string, and the pieces around it are glued together, until no such block is left. Return what remains.

## Idea

This is the "remove adjacent pattern and let the neighbours meet" situation, which a stack handles in one pass. Store the processed prefix as a stack of runs `(char, count)`. A block can only appear at the moment a run of `)` grows to exactly `k`; it is removable when the run right below it is a run of `(` with at least `k` characters. Then pop the `)` run and take `k` from the `(` run (popping it if it becomes empty). Whatever is exposed is again a valid run, so later characters merge into it naturally.

A run of `)` that reaches `k` while the `(` run below is too short can never become removable later: the run below can no longer grow.

## Steps

1. For each character, extend the top run if it has the same character, otherwise push a new run of length 1.
2. If the character is `)`, the top run has exactly `k` characters and the run below has at least `k`, pop the top run and subtract `k` from the run below, popping it if it reaches 0.
3. Concatenate the remaining runs.

## Complexity

- **Time:** O(n)
- **Space:** O(n)

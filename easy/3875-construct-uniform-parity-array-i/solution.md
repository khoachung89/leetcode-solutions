# 3875. Construct Uniform Parity Array I

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/construct-uniform-parity-array-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For each position of an array of distinct integers you either keep the value or replace it with the value minus the value at some other position. Can the resulting array be made all even or all odd?

## Idea
Only parity matters, and subtracting changes parity exactly when the subtracted value is odd.
- If every value is already even, keep them all: all even.
- Otherwise there is an odd value `o`. Keep every odd value, and replace every even value `e` with `e - o`, which is odd. `o` is at a different index from any even value, so the choice is always allowed. Result: all odd.

Both cases succeed, so the answer is always `true` (one element alone is trivially uniform too). The brute force over every choice agrees on all small arrays.

## Steps
1. Return `true`.

## Complexity
- **Time:** O(1).
- **Space:** O(1).

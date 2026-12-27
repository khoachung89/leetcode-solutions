# 2154. Keep Multiplying Found Values by Two

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting, Simulation · [Problem on LeetCode](https://leetcode.com/problems/keep-multiplying-found-values-by-two/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start from a given number. As long as the current number appears in the array, double it. Report the number you end with.

## Idea

The only question asked repeatedly is "is this value in the array?". Put the array in a hash set once, and each check costs O(1). The value at least doubles each step, so there are only a handful of steps before it leaves the range of the array's values.

## Steps

1. Build a set of the array's values.
2. While `original` is in the set, set `original = 2 * original`.
3. Return `original`.

## Complexity

- **Time:** O(n + log(maxValue / original)): building the set, then a logarithmic number of doublings.
- **Space:** O(n) for the set.

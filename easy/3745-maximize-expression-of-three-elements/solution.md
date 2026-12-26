# 3745. Maximize Expression of Three Elements

**Difficulty:** Easy · **Tags:** Array, Greedy, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximize-expression-of-three-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick three elements at different positions, call them `a`, `b`, `c`, and make `a + b - c` as large as possible.

## Idea

The two added terms should be as large as possible and the subtracted term as small as possible. After sorting, the two largest values sit at the end and the smallest at the front. With at least three elements these are three different positions, so the greedy choice is always legal.

## Steps

1. Sort a copy of the array.
2. Return `last + secondLast - first`.

## Complexity

- **Time:** O(n log n) (a single pass tracking the top two and the minimum would give O(n)).
- **Space:** O(n) for the sorted copy.

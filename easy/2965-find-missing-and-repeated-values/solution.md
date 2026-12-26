# 2965. Find Missing and Repeated Values

**Difficulty:** Easy · **Tags:** Array, Hash Table, Math, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-missing-and-repeated-values/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An `n x n` grid should hold every number from 1 to `n^2` once, but one number appears twice and another is absent. Return `[twice, absent]`.

## Idea

The values live in the small, known range `1..n^2`, so a plain counting array works as a perfect hash: tally every cell, then the value with count 2 is the repeated one and the value with count 0 is the missing one.

(A math alternative uses the sum and the sum of squares of `1..n^2` to get two equations in the two unknowns; the counting version is simpler and just as fast.)

## Steps

1. Make a zeroed array `seen` of size `n^2 + 1`.
2. For every cell value `v`, increment `seen[v]`.
3. Scan `1..n^2`: count 2 gives the repeated value, count 0 the missing one.
4. Return them in that order.

## Complexity

- **Time:** O(n^2), the size of the grid.
- **Space:** O(n^2) for the counts.

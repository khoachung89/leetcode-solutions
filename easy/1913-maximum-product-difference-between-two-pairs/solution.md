# 1913. Maximum Product Difference Between Two Pairs

**Difficulty:** Easy · **Tags:** Array, Sorting, Quicksort · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-difference-between-two-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick four different positions of a positive-integer array and split them into two pairs so that (product of the first pair) minus (product of the second pair) is as large as possible. Return that value.

## Idea

To maximise `a*b - c*d` with positive numbers we want `a*b` as large as possible and `c*d` as small as possible. The largest product uses the two largest values, the smallest product uses the two smallest values, and with at least four elements these four positions never overlap. Sorting would work, but one pass that keeps the top two and bottom two is enough.

## Steps

1. Keep `big1 >= big2` (two largest seen) and `small1 <= small2` (two smallest seen).
2. For each `x`, shift it into the top pair and into the bottom pair where it belongs.
3. Return `big1 * big2 - small1 * small2`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

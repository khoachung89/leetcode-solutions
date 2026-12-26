# 375. Guess Number Higher or Lower II

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Minimax, Game Theory · [Problem on LeetCode](https://leetcode.com/problems/guess-number-higher-or-lower-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A hidden number lies in `1..n`. Each wrong guess `x` costs `x` and tells you whether the target is higher or lower. Find the smallest budget that lets you always find the number, no matter which number was chosen.

## Idea

This is a game against an adversary: we pick the guess, the adversary picks the answer that hurts us most. For a range `lo..hi`, guessing `g` costs `g` (assume the guess is wrong, the adversary can always make it so when the range has more than one number) plus the worse of the two remaining sub-ranges:

`cost(lo, hi) = min over g of [ g + max(cost(lo, g-1), cost(g+1, hi)) ]`

with `cost = 0` for an empty range or a single number (no wrong guess is needed). Binary search is not optimal here because guesses have different prices; the DP weighs that.

The sub-ranges are strictly shorter, so we fill the table by increasing range length.

## Steps

1. Make a table `cost` of size `(n + 2) x (n + 2)` filled with 0 (the padding covers `g - 1 < lo` and `g + 1 > hi`).
2. For each length from 2 to `n`, and each `lo` with `hi = lo + length - 1`, try every `g` in `lo..hi` and keep the minimum of `g + max(cost[lo][g-1], cost[g+1][hi])`.
3. Return `cost[1][n]`.

## Complexity

- **Time:** O(n³): O(n²) ranges, each trying O(n) guesses.
- **Space:** O(n²) for the table.

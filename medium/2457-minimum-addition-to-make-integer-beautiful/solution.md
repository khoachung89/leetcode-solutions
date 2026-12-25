# 2457. Minimum Addition to Make Integer Beautiful

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-addition-to-make-integer-beautiful/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a positive integer `n` and a bound `target`, find the smallest non-negative `x` such that the digit sum of `n + x` is at most `target`.

## Idea

Adding a small amount to `n` only lowers the digit sum when it causes a carry: increasing the last digit without a carry raises the sum. The cheapest way to make a carry happen is to round `n` up to the next multiple of 10, which turns the last digit into 0 and adds 1 to the digit before it. If that is still too big, round up to the next multiple of 100, then 1000, and so on. Each rounding is the smallest addition that clears one more low digit, so the first rounded value whose digit sum fits is the answer. The problem guarantees a solution exists (a power of ten has digit sum 1).

## Steps

1. Let `x = n` and `p = 10`.
2. While the digit sum of `x` exceeds `target`: set `x = (x // p + 1) * p`, then `p *= 10`.
3. Return `x - n`.

## Complexity

- **Time:** O(d^2) where d is the number of digits (at most 13), since each step recomputes a digit sum.
- **Space:** O(1).

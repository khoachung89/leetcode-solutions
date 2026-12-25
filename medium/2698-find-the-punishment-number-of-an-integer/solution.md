# 2698. Find the Punishment Number of an Integer

**Difficulty:** Medium · **Tags:** Math, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/find-the-punishment-number-of-an-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call `i` special when the decimal digits of `i²` can be cut into consecutive pieces whose values add up to `i` (for example 81 → 8 + 1 = 9). Return the sum of `i²` over all special `i` from 1 to `n`.

## Idea

For each `i` test `i²` with backtracking. Cutting off the last piece is arithmetic: with `p` a power of ten, the last piece is `num % p` and the rest is `num / p`. Recurse on the rest with the target reduced by that piece. Two prunings keep it fast: stop when the target goes negative, and when the remaining number is already smaller than the target (no split of a number can sum to more than the number itself). `i²` has at most 7 digits, so each test explores at most 2^6 splits.

## Steps

1. `canSplit(num, target)`: true if `num == target`; false if `target < 0` or `num < target`.
2. Otherwise, for `p = 10, 100, ...` while `p <= num`, return true if `canSplit(num / p, target - num % p)`.
3. Sum `i²` for every `i` in `1..n` with `canSplit(i², i)`.

## Complexity

- **Time:** O(n · 2^d) with `d` the number of digits of `n²` (at most 7), effectively O(n).
- **Space:** O(d) recursion depth.

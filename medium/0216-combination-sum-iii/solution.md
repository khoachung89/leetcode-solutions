# 216. Combination Sum III

**Difficulty:** Medium · **Tags:** Array, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/combination-sum-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find every set of exactly `k` distinct digits from 1 to 9 whose sum is `n`. Each set is listed once; the order of the sets does not matter.

## Idea

The search space is tiny (subsets of nine digits), so backtracking is the natural fit. Picking digits in increasing order makes every set appear exactly once and gives a cheap cut: once the next digit is larger than what is left of the sum, every later digit is too, so the loop can stop.

## Steps

1. `backtrack(start, remaining)` with the current `path` of chosen digits.
2. If `path` already has `k` digits, record it when `remaining == 0`, then return.
3. Otherwise try each digit `d` from `start` to 9; stop as soon as `d > remaining`.
4. Push `d`, recurse with `(d + 1, remaining - d)`, pop `d`.
5. Start with `backtrack(1, n)`.

## Complexity

- **Time:** O(C(9, k) · k), bounded by the 2^9 subsets of the digits.
- **Space:** O(k) for the recursion and the current path (plus the output).

# 967. Numbers With Same Consecutive Differences

**Difficulty:** Medium · **Tags:** Backtracking, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/numbers-with-same-consecutive-differences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List every `n`-digit number without a leading zero in which each pair of neighbouring digits differs by exactly `k`. Any order is accepted.

## Idea

A valid number is fully decided by its first digit and, for each later digit, a choice between `last - k` and `last + k` (if that stays in 0..9). So build the numbers level by level: start with the digits 1..9, and at each step extend every number by each allowed next digit. When `k = 0` the two choices coincide, so only one child must be added or duplicates appear.

## Steps

1. `level = [1, ..., 9]`.
2. Repeat `n - 1` times: for each number, take its last digit `d`, and for each distinct `e` in `{d - k, d + k}` with `0 <= e <= 9`, add `num * 10 + e` to the next level.
3. Return the last level.

## Complexity

- **Time:** O(9 · 2^(n-1)) in the worst case, the size of the output (each number is built in O(1) from its parent).
- **Space:** O(9 · 2^(n-1)) for the levels.

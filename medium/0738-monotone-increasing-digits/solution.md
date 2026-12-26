# 738. Monotone Increasing Digits

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/monotone-increasing-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a non-negative integer, return the largest number not above it whose decimal digits never decrease from left to right.

## Idea

If the digits already never decrease, the number itself is the answer. Otherwise, at the first place where a digit is bigger than the one after it, that digit must drop by one, and everything after it can then be as large as possible: all nines. Lowering a digit can create a new descent with the digit before it (as in `332`), so scan from the right and let the drop ripple leftwards, remembering the leftmost position that was lowered.

## Steps

1. Write `n` as a list of digits and set `mark` to the length (no nines yet).
2. Walk `i` from the last index down to 1. If `d[i-1] > d[i]`, decrease `d[i-1]` by one and set `mark = i`.
3. Replace every digit from `mark` onward with `9`.
4. Convert the digits back to a number (a leading zero disappears on its own, e.g. `10 -> 09 -> 9`).

## Complexity

- **Time:** O(d), where d is the number of digits (at most 10).
- **Space:** O(d) for the digit list.

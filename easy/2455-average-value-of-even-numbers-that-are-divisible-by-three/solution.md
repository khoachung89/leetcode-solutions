# 2455. Average Value of Even Numbers That Are Divisible by Three

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Average (rounded down) the numbers in a list of positive integers that are both even and multiples of 3. If no number qualifies, the answer is 0.

## Idea

Being even and a multiple of 3 is the same as being a multiple of 6, since 2 and 3 share no factor. Sum and count those numbers in one pass, then divide with integer division.

## Steps

1. Walk the array; for each `x` with `x % 6 == 0`, add it to `total` and increment `count`.
2. Return `total // count`, or 0 when `count` is 0 (avoid dividing by zero).

## Complexity

- **Time:** O(n).
- **Space:** O(1).

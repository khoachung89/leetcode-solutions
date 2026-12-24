# 3704. Count No-Zero Pairs That Sum to N

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ordered pairs of positive integers `(a, b)` with `a + b = n` such that neither `a` nor `b` contains the digit `0` in its decimal form. `n` can be as large as about `10^15`, so trying every `a` is out of the question.

## Idea

Do the addition column by column, from the least significant digit, like on paper: at each column the two chosen digits plus the incoming carry must produce `n`'s digit, and they decide the outgoing carry. That is a digit DP whose state is just the carry (0 or 1).

The only trouble is the "no zero" rule: inside a number every digit must be 1..9, but above its highest digit the number has implicit zeros. So fix the lengths first: for every pair `(la, lb)` with `1 <= la, lb <= len(n)`, column `i` uses digits 1..9 for `a` when `i < la` and the single digit 0 otherwise (same for `b`). Each pair of lengths is counted separately, so no pair `(a, b)` is counted twice, and the carry out of the top column must be 0.

## Steps

1. Write `n`'s digits least significant first; let `L` be their count.
2. For each `la` and `lb` in `1..L`:
   - start with `ways = [1, 0]` (one way, no carry);
   - for each column `i`, try every allowed digit pair `(x, y)` and carry `c`; if `(x + y + c) % 10` is `n`'s digit, add `ways[c]` to `next[(x + y + c) / 10]`;
   - add `ways[0]` after the last column to the answer.
3. Return the total.

## Complexity

- **Time:** O(L^3 · 2 · 81) with `L <= 16`, a few hundred thousand steps.
- **Space:** O(L) for the digits.

# 2375. Construct Smallest Number From DI String

**Difficulty:** Medium · **Tags:** String, Backtracking, Stack, Greedy · [Problem on LeetCode](https://leetcode.com/problems/construct-smallest-number-from-di-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A pattern of `I` (next digit larger) and `D` (next digit smaller) of length `n` describes `n + 1` digits. Using each digit from 1 to 9 at most once, build the smallest number whose consecutive digits follow the pattern.

## Idea

The smallest digits should go first, so start from `1 2 3 ... n+1` written in order: that already satisfies every `I`. A run of `D`s needs its stretch of digits to fall instead, and the cheapest fix is to reverse just that stretch (the digit before the run up to the digit after it). Reversing keeps the same set of small digits in the same positions block, so nothing earlier gets larger than necessary.

A stack does the reversing on the fly: push the next digit at every position; when the pattern says `I`, or the pattern ends, pop everything into the answer. Digits pushed during a run of `D`s come out in reverse order.

Backtracking over permutations also works (at most 9 digits), but the greedy is linear.

## Steps

1. For `i` from 0 to `n`: push digit `i + 1`.
2. If `i == n` or `pattern[i] == 'I'`, pop the whole stack onto the answer.
3. Return the answer.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the stack and the answer.

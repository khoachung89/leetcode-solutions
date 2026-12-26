# 172. Factorial Trailing Zeroes

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/factorial-trailing-zeroes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many zeros `n!` ends with, without computing the (huge) factorial itself.

## Idea

A trailing zero comes from a factor of 10, which is `2 × 5`. In `1 × 2 × ... × n` there are always more factors of 2 than of 5, so the answer is simply the number of factors of 5 in `n!`. Every multiple of 5 gives one, every multiple of 25 gives one more, every multiple of 125 another, and so on:

`n/5 + n/25 + n/125 + ...` (integer division).

Dividing `n` by 5 repeatedly and summing the quotients produces exactly these terms.

## Steps

1. `count = 0`.
2. While `n > 0`: `n = n // 5`, then `count += n`.
3. Return `count`.

Dividing `n` (instead of multiplying a power of 5) avoids overflow for large `n`.

## Complexity

- **Time:** O(log₅ n).
- **Space:** O(1).

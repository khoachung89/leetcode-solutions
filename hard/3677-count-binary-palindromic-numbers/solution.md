# 3677. Count Binary Palindromic Numbers

**Difficulty:** Hard · **Tags:** Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/count-binary-palindromic-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the integers from 0 to `n` (inclusive) whose binary form, written without leading zeros, reads the same backwards. `n` can be as large as 10^15, so the numbers cannot be listed.

## Idea

A binary palindrome of length `L` is fixed by its first `ceil(L/2)` bits, and the first of those must be 1. So there are `2^(ceil(L/2) - 1)` palindromes of each length `L`. Every length shorter than `n`'s bit length counts in full.

For the length of `n` itself, compare first halves. Taking the first `h = ceil(L/2)` bits of `n` as `prefix`:

- every first half from `2^(h-1)` to `prefix - 1` gives a palindrome smaller than `n` (it is already smaller in the high bits);
- the palindrome built from `prefix` itself (mirror it, skipping the middle bit when `L` is odd) counts only if it is at most `n`.

Add 1 for the number 0, whose form `"0"` is a palindrome.

## Steps

1. If `n == 0` return 1.
2. `L` = bit length of `n`; start with `ans = 1` for zero.
3. For each length `1..L-1` add `2^(ceil(len/2) - 1)`.
4. `prefix = n >> (L - h)`; add `prefix - 2^(h-1)`.
5. Mirror `prefix` into a full palindrome; if it is `<= n`, add 1.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).

JavaScript and TypeScript use `BigInt` because their bit operators work on 32 bits only.

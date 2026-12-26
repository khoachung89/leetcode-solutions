# 1980. Find Unique Binary String

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/find-unique-binary-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You get `n` different binary strings, each of length `n`. Produce any binary string of length `n` that is not among them.

## Idea

Cantor's diagonal argument builds such a string directly. Let bit `i` of the answer be the opposite of bit `i` of the `i`-th string. Then the answer differs from string 0 at position 0, from string 1 at position 1, and so on, so it differs from every given string. This needs exactly `n` strings of length `n`, which is what we have.

(A set lookup over `0 .. n` also works: there are `2^n` strings but only `n` are taken, so one of the first `n + 1` numbers written in binary is free. The diagonal needs no set at all.)

## Steps

1. For each `i` from `0` to `n - 1`, take `nums[i][i]` and flip it.
2. Join the flipped bits into a string and return it.

## Complexity

- **Time:** O(n), one character per string.
- **Space:** O(n) for the answer.

## Tests

Any missing string is valid, so the tests use the `missingBinaryString` validator: length `n`, only `'0'` and `'1'`, and not in `nums`. Extra cases include `n = 1` and a full list of 16 strings of length 16.

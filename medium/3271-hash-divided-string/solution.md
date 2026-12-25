# 3271. Hash Divided String

**Difficulty:** Medium · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/hash-divided-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string's length is a multiple of `k`. Cut it into consecutive blocks of `k` letters; each block becomes one letter: add up the alphabet positions (`a` = 0 ... `z` = 25) of its letters, take the sum modulo 26 and map it back to a letter. Return the letters of all blocks in order.

## Idea

This is a direct simulation; nothing needs to be shared between blocks. Walk the string in steps of `k`, sum the block, reduce it modulo 26.

## Steps

1. For `start = 0, k, 2k, ...`: sum `c - 'a'` over `s[start .. start + k - 1]`.
2. Append the letter `'a' + sum % 26`.
3. Return the joined letters.

## Complexity

- **Time:** O(n): every character is read once.
- **Space:** O(n / k) for the result.

# 3138. Minimum Length of Anagram Concatenation

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-length-of-anagram-concatenation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string was built by gluing together several rearrangements of one hidden string `t`. Return the smallest length `t` could have.

## Idea

If `t` has length `d`, then `d` divides `n`, and every aligned block of length `d` has exactly the same letter counts. So try the divisors of `n` from small to large and return the first one whose blocks all share the letter counts of the first block. `d = n` always works.

## Steps

1. For each `d` from 1 to `n` that divides `n`:
2. Count the letters of the first block `s[0..d)`.
3. Count the letters of every later block `s[i..i+d)` and compare with the first.
4. If all match, return `d`.

## Complexity

- **Time:** O(n · σ(n)) in the worst case, where σ(n) is the number of divisors of `n` (each check reads the whole string once, plus 26 per block). With `n ≤ 10^5` this is a few million steps.
- **Space:** O(1), two arrays of 26 counters.

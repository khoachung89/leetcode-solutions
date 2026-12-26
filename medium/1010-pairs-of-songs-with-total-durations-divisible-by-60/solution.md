# 1010. Pairs of Songs With Total Durations Divisible by 60

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given song lengths in seconds, count the pairs of different songs (by position) whose combined length is a multiple of 60.

## Idea

Only the remainder modulo 60 matters. A song with remainder `r` pairs with any earlier song whose remainder is `(60 - r) % 60` (so remainder 0 pairs with 0 and 30 pairs with 30). Keep a count of the remainders already seen and add the matching count as each song arrives, which counts every pair exactly once.

## Steps

1. Keep `count[0..59]`, all zero, and `pairs = 0`.
2. For each length `t`, let `r = t % 60`.
3. Add `count[(60 - r) % 60]` to `pairs`.
4. Increment `count[r]`.
5. Return `pairs`.

The answer can reach about 1.8 billion (60 000 songs, all of length 60), which still fits in a 32-bit signed integer; the C# version sums in a `long` to be safe.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1), a fixed table of 60 counters.

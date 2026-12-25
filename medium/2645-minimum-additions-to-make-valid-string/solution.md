# 2645. Minimum Additions to Make Valid String

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Stack, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-additions-to-make-valid-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string made only of `a`, `b` and `c` may get extra letters inserted anywhere. Find the fewest insertions that turn it into `"abc"` repeated some number of times.

## Idea

In the final string every block is `abc`, so inside one block the letters strictly increase. The given letters keep their order, so consecutive letters can share a block only if the second is strictly larger than the first. Greedily packing as many letters as possible into each block means a new block starts exactly when `word[i] <= word[i-1]`. With `k` blocks the final length is `3k`, and the insertions are `3k - n`.

## Steps

1. Start with `blocks = 1`.
2. For each `i >= 1`, if `word[i] <= word[i-1]`, increment `blocks`.
3. Return `3 * blocks - len(word)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

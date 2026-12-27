# 2609. Find the Longest Balanced Substring of a Binary String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A balanced substring is some zeros followed by the same number of ones (all zeros first). Return the length of the longest balanced substring of a binary string; the empty one counts, so the answer is at least 0.

## Idea

A balanced substring sits at the boundary between a run of zeros and the run of ones right after it. If the zero run has length `z` and the one run `o`, the best we can take there is `min(z, o)` of each, giving `2 * min(z, o)`. Scan the string run by run and keep the maximum.

## Steps

1. `i = 0`, `best = 0`.
2. While `i < n`: count consecutive zeros (`z`), then consecutive ones (`o`), advancing `i`.
3. `best = max(best, 2 * min(z, o))`.
4. Return `best`.

## Complexity

- **Time:** O(n), each character is read once.
- **Space:** O(1).

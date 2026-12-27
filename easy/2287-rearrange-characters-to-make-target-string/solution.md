# 2287. Rearrange Characters to Make Target String

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/rearrange-characters-to-make-target-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using each letter of `s` at most once, how many full copies of the word `target` can be spelled?

## Idea

Order does not matter, only counts. A letter `c` that `target` uses `k` times can support `have[c] // k` copies on its own. Every copy needs every letter, so the answer is the smallest of those ratios: the scarcest letter is the bottleneck.

## Steps

1. Count the letters of `s` and of `target`.
2. For each letter `c` that appears in `target` with count `k`, compute `have[c] // k`.
3. Return the minimum of these values (0 if some needed letter is missing from `s`).

## Complexity

- **Time:** O(|s| + |target|).
- **Space:** O(1), two arrays of 26 counters.

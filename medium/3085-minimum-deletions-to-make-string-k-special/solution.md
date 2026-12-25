# 3085. Minimum Deletions to Make String K-Special

**Difficulty:** Medium · **Tags:** Hash Table, String, Greedy, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete as few characters as possible so that, among the letters that remain, the largest and smallest frequencies differ by at most `k`.

## Idea

Only the frequencies matter (at most 26 numbers). Suppose the smallest frequency we keep is `low`. Then every letter rarer than `low` must disappear completely (we cannot raise counts), and every letter with more than `low + k` copies is trimmed to exactly `low + k`; the others are untouched. The best `low` is always one of the existing frequencies: if `low` is not one, raising it to the next existing frequency removes nothing extra and can only reduce trimming. So try each existing frequency as `low` and keep the cheapest.

## Steps

1. Count the frequency of every letter.
2. For each frequency `low`, add up `f` for every `f < low` and `f - (low + k)` for every `f > low + k`.
3. Return the minimum over all choices of `low`.

## Complexity

- **Time:** O(n + 26^2).
- **Space:** O(26).

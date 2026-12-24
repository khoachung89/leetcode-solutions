# 940. Distinct Subsequences II

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/distinct-subsequences-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many different non-empty strings can be obtained from a lowercase string by deleting some of its characters (keeping the order of the rest). Return the count modulo 10^9 + 7.

## Idea

Group the distinct subsequences seen so far by their **last letter**: `end[c]` counts those ending with `c`, and `total` is the sum over all letters. When the next character `c` arrives, the subsequences that end with this `c` are exactly "any distinct subsequence so far, or the empty one, followed by `c`", which is `total + 1` strings, all different. This set already contains every subsequence that used to end with `c` (each of those is some shorter subsequence plus `c`), so the old `end[c]` is *replaced*, not added to. That replacement is what removes duplicates.

## Steps

1. Set `end[0..25] = 0` and `total = 0`.
2. For each character `c` of `s`:
   - `added = total + 1`
   - `total = total - end[c] + added`
   - `end[c] = added`
   (all modulo 10^9 + 7, keeping the result non-negative).
3. Return `total`.

## Complexity

- **Time:** O(n), constant work per character.
- **Space:** O(1), 26 counters.

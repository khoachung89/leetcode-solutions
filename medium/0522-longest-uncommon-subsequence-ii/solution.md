# 522. Longest Uncommon Subsequence II

**Difficulty:** Medium · **Tags:** Array, Hash Table, Two Pointers, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/longest-uncommon-subsequence-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of strings, find the length of the longest string that is a subsequence of exactly one string in the list, or -1 if there is none.

## Idea

If some subsequence `x` of `s` is uncommon (it fits in no other string), then `s` itself is uncommon too: anything that contains `s` as a subsequence also contains `x`. And `s` is at least as long as `x`. So we only need to test the whole strings: a string is a valid answer exactly when it is not a subsequence of any **other** entry (a duplicate entry counts as another entry).

The subsequence test is the classic two-pointer scan. The list is small, so checking every pair is fine.

## Steps

1. For each string `s` at index `i` (skip it if it cannot beat the current best length):
2. Check with two pointers whether `s` is a subsequence of any `strs[j]`, `j != i`.
3. If it fits in none of them, update `best = len(s)`.
4. Return `best` (-1 if nothing qualified).

## Complexity

- **Time:** O(n² · L), where n is the number of strings and L their maximum length.
- **Space:** O(1) extra.

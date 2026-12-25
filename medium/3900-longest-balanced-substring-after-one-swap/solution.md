# 3900. Longest Balanced Substring After One Swap

**Difficulty:** Medium · **Tags:** Hash Table, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/longest-balanced-substring-after-one-swap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a binary string you may swap two characters at most once. Then choose a substring with as many zeros as ones. Return the longest length such a substring can have (0 if only the empty one works).

## Idea

A swap that moves a character into the chosen window and another out changes the window's "ones minus zeros" by exactly 2; a swap inside or entirely outside the window changes nothing. So a window `[l, r)` can be made balanced when:

- its difference is already 0, or
- it has one extra pair of ones (difference +2) and some zero lies **outside** it, or
- it has one extra pair of zeros (difference -2) and some one lies outside it.

With `Z` zeros in the whole string, a window with difference +2 and length `L` holds `(L - 2) / 2` zeros, so a zero is left outside exactly when `L <= 2Z`. Similarly difference -2 needs `L <= 2O`, with `O` the number of ones.

Using prefix balances `P`, a window with difference `d` ending at `r` starts at an index `l` with `P[l] = P[r] - d`. Keep, for every balance value, the sorted list of indexes where it occurs. For each `r` and each of the three cases, binary-search the earliest such `l` that also respects the length cap.

## Steps

1. Count zeros and ones; build `P` and the position lists (indexes are appended in order, so the lists are sorted).
2. For each `r`, query: balance `P[r]` with no cap; balance `P[r] - 2` with cap `2Z`; balance `P[r] + 2` with cap `2O`. Each query finds the first stored `l >= r - cap` and accepts it if `l < r`.
3. Return the longest window found.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).

# 1286. Iterator for Combination

**Difficulty:** Medium · **Tags:** String, Backtracking, Design, Iterator · [Problem on LeetCode](https://leetcode.com/problems/iterator-for-combination/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build an iterator over a string of distinct, sorted lowercase letters that hands out every way to choose a fixed number of those letters (keeping their order), one per `next()` call, in lexicographic order, and can report through `hasNext()` whether any are left.

## Idea

A combination is an increasing list of positions `idx[0] < idx[1] < ... < idx[k-1]`. Because the letters are sorted, lexicographic order of the strings equals lexicographic order of these index lists. The next list is found like incrementing a number with a varying digit limit: position `i` can go up to `n - k + i` at most (it needs room for the `k - 1 - i` positions after it). Take the rightmost position that is below its limit, move it up by one, and reset every position after it to the smallest values that keep the list increasing. When no position can move, the last combination was just returned.

This produces each combination lazily in O(k) time and O(k) memory, instead of generating all C(n, k) strings up front (which also works for the given limits, but uses far more memory).

## Steps

1. Constructor: `idx = [0, 1, ..., k-1]`, `hasMore = true`.
2. `next()`: build the string from `idx`, then advance:
   - find the rightmost `i` with `idx[i] < n - k + i`;
   - if none, set `hasMore = false`;
   - otherwise `idx[i] += 1` and `idx[j] = idx[j-1] + 1` for every `j > i`.
3. `hasNext()`: return `hasMore`.

## Complexity

- **Time:** O(k) per call (building the string plus one advance).
- **Space:** O(k) for the index array.

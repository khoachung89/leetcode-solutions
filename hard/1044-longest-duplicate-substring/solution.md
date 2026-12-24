# 1044. Longest Duplicate Substring

**Difficulty:** Hard · **Tags:** String, Binary Search, Sliding Window, Rolling Hash, Suffix Array · [Problem on LeetCode](https://leetcode.com/problems/longest-duplicate-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a lowercase string, return any longest substring that appears at least twice (the occurrences may overlap), or the empty string if no substring repeats.

## Idea

Two observations combine:

1. **Monotonic in length.** If some substring of length `L` repeats, then its prefix of length `L - 1` repeats too. So "is there a repeated substring of length `L`?" is true up to some threshold and false after it, which lets us binary search on `L`.
2. **Fast check for one length.** For a fixed `L`, slide a window over the string and keep a Rabin-Karp rolling hash of it: removing the left character and adding the right one is O(1). Store each hash with the window starts that produced it. When a hash repeats, compare the actual substrings to rule out a collision, so the answer is always correct.

## Steps

1. Binary search `L` in `1..n-1`.
2. `find(L)`: hash the first window (`h = h * 26 + code`, modulo `10^9 + 7`) and precompute `26^L`. For each next window, update the hash, look it up in a map from hash to starts, and if any stored start has the same substring, return the current start. Otherwise record it.
3. If `find(mid)` succeeds, remember the substring and search longer; otherwise search shorter.
4. Return the remembered substring (empty when nothing repeats).

## Complexity

- **Time:** O(n log n) expected: each of the O(log n) checks is O(n) plus the rare collision comparisons.
- **Space:** O(n) for the hash map.

Base 26 keeps every intermediate product below 2^53, so the same arithmetic works with JavaScript numbers. A suffix array with LCP gives a deterministic O(n log n) alternative.

# 3934. Smallest Unique Subarray

**Difficulty:** Hard · **Tags:** Array, Hash Table, Binary Search, Rolling Hash, Suffix Array, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/smallest-unique-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the shortest length `L` such that some contiguous block of length `L` occurs only once in the array.

## Idea
The whole array always occurs once, so an answer exists. If a block of length `L` occurs once, extending it by one element (when possible) gives a block that also occurs once: a second copy of the longer block would contain a second copy of the shorter one. So "some block of length `L` is unique" is monotone in `L`, and we can binary search `L`.

For a fixed `L`, hash every window of length `L` with a polynomial rolling hash and count the hashes; the length works if some hash occurs exactly once. Two independent moduli make a collision (which could only make the answer too large) practically impossible. A suffix array with LCP gives a deterministic alternative: the shortest unique block starting at `i` has length `max(lcp with its neighbours) + 1`.

## Steps
1. Precompute prefix hashes and powers for two moduli.
2. `hasUnique(L)`: count the hash pairs of all windows of length `L`; return whether any count is 1.
3. Binary search the smallest `L` in `[1, n]` with `hasUnique(L)`.

## Complexity
- **Time:** O(n log n) expected.
- **Space:** O(n).

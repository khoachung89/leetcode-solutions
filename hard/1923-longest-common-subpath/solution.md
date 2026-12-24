# 1923. Longest Common Subpath

**Difficulty:** Hard · **Tags:** Array, Binary Search, Rolling Hash, Suffix Array, Hash Function, Suffix Automaton, Suffix Tree · [Problem on LeetCode](https://leetcode.com/problems/longest-common-subpath/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Several friends each walked a path, given as a sequence of city numbers. Find the length of the longest contiguous run of cities that appears in every path (0 if there is none).

## Idea
Two observations combine:

1. **Monotonic:** if every path shares a common run of length `L`, they also share one of length `L - 1` (drop its last city). So the answer can be found by binary search on `L`.
2. **Fixed-length check by hashing:** for a fixed `L`, every window of length `L` in a path gets a rolling hash in O(1) after the first one. Collect the hashes of the shortest path, then keep only those that also appear in each other path; the check succeeds if anything survives.

To make collisions negligible, each window gets two polynomial hashes with different moduli and bases, packed into one key. Both moduli are below 2^26, so in JavaScript the products of residues and the packed key `h1 · M2 + h2` stay exact in a double.

## Steps
1. Sort the paths by length; the answer is at most the shortest length.
2. `common(L)`: compute the set of window keys of the shortest path; for each other path, keep the keys of its windows that are already in the set. Return false as soon as the set is empty.
3. Rolling hash: `h = h · B + city`, and once the window is longer than `L`, subtract `city_out · B^L` (all modulo `M`).
4. Binary search the largest `L` in `0 .. shortest length` with `common(L)` true.

## Complexity
- **Time:** O(S · log m), where `S` is the total length of all paths and `m` the shortest path length (expected, because of the hash sets).
- **Space:** O(m) for the key sets.

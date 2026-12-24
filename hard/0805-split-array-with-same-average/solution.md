# 805. Split Array With Same Average

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Dynamic Programming, Bit Manipulation, Meet in the Middle, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/split-array-with-same-average/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the array can be cut into two non-empty groups whose averages are equal.

## Idea

If one group has the same average as the whole array, so does the other. Replace each `x` by `x·n - total`: now the overall average is 0, and a group has the right average exactly when its shifted values sum to 0. The question becomes "is there a non-empty proper subset with sum 0?". With up to 30 numbers, 2^30 subsets are too many, but **meet in the middle** works: enumerate the 2^15 subset sums of each half and look for a left sum `s` and a right sum `-s`.

Care is needed so the subset is neither empty nor the whole array: accept a zero sum from either half alone; for pairs, use only non-empty, non-full subsets on both sides (a pair that uses a full half is the complement of a one-half answer, which is already found).

## Steps

1. If `n < 2`, return false. Shift values: `v = x·n - total`.
2. Split into `left` (first `n/2`) and `right`, and compute all subset sums of each with bitmasks.
3. For each non-empty left mask: if its sum is 0, return true; if it is not the full mask, store the sum in a set.
4. For each non-empty right mask: if its sum is 0, return true; if it is not the full mask and `-sum` is in the set, return true.
5. Return false.

## Complexity

- **Time:** O(2^(n/2)), about 32k sums per half.
- **Space:** O(2^(n/2)) for the sums and the set.

# 454. 4Sum II

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/4sum-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Four arrays of the same length `n` are given. Count the index tuples `(i, j, k, l)`, one index per array, whose four values add up to zero.

## Idea

Trying all tuples costs O(n⁴). Split the four arrays into two halves instead (**meet in the middle**): a tuple sums to zero exactly when `a + b = -(c + d)`. So:

- enumerate the `n²` sums `a + b` of the first two arrays and count how often each occurs in a hash map;
- enumerate the `n²` sums `c + d` of the last two arrays and, for each, add how many first-half sums equal `-(c + d)`.

Counting (not just remembering) the first-half sums matters: different index pairs with the same sum are different tuples. This is the "complement lookup" of Two Sum applied to pair sums.

## Steps

1. Build `pairSums`: for every `a` in `nums1` and `b` in `nums2`, increment `pairSums[a + b]`.
2. For every `c` in `nums3` and `d` in `nums4`, add `pairSums[-(c + d)]` (0 if missing) to the total.
3. Return the total.

## Complexity

- **Time:** O(n²).
- **Space:** O(n²) for the map.

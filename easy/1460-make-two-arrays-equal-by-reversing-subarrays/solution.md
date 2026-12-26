# 1460. Make Two Arrays Equal by Reversing Subarrays

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may reverse any contiguous piece of `arr` as many times as we like. Decide whether `arr` can be turned into `target` (both have the same length).

## Idea

Reversing a piece of length 2 just swaps two neighbours, and adjacent swaps are enough to reach any ordering (that is how bubble sort works). Reversals never add or remove values. So `arr` can become `target` exactly when both hold the same values with the same multiplicities.

## Steps

1. Count how many times each value appears in `target`.
2. Walk `arr`, decrementing the count of each value; if a count would drop below zero, the multisets differ, so return `false`.
3. Equal lengths plus no negative count means the multisets are equal: return `true`.

Sorting both arrays and comparing them is an equally valid O(n log n) alternative.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counts.

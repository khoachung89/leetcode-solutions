# 2099. Find Subsequence of Length K With the Largest Sum

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose `k` elements of an array, keeping them in their original order, so that their sum is as large as possible. Return the chosen elements; any best choice is fine.

## Idea

A subsequence may skip anything, so the order constraint does not limit which elements can be chosen: the largest sum always comes from the `k` largest values. Order only matters for the output. So remember positions: sort the indexes by value (largest first), keep the first `k`, sort those indexes back into increasing order, and read the values.

A min-heap of size `k` over `(value, index)` does the selection in O(n log k), which helps when `k` is much smaller than `n`; sorting is simpler and fast enough here.

## Steps

1. Sort the indexes `0..n-1` by `nums[i]`, largest first.
2. Keep the first `k` indexes.
3. Sort them in increasing order.
4. Return `nums[i]` for each kept index.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the index array.

## Tests

When values tie, several subsequences reach the best sum, so the tests use the `maxSumSubsequence` validator: length `k`, a real subsequence of `nums` in order, and a sum equal to the sum of the `k` largest values. Extra cases include `k = n`, all-negative arrays, ties between equal values, and a random array of 1000 values.

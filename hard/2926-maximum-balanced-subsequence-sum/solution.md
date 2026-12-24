# 2926. Maximum Balanced Subsequence Sum

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-balanced-subsequence-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a non-empty subsequence of the array. For every two neighbouring picks at indexes `i < j`, the value may not climb more slowly than the index: `nums[j] - nums[i] >= j - i`. Return the largest possible sum of the picked values.

## Idea

Move the indexes to one side: the condition becomes `nums[i] - i <= nums[j] - j`. Write `key[i] = nums[i] - i`. A balanced subsequence is just a subsequence whose keys never decrease, so this is a "best-weight non-decreasing subsequence" problem.

Let `dp[i]` be the best sum of a balanced subsequence that ends at `i`:

`dp[i] = nums[i] + max(0, max dp[j] over j < i with key[j] <= key[i])`.

The `max(0, ...)` drops a predecessor chain whose sum is negative. Computing the inner maximum by scanning is O(n²). Instead, compress the keys to ranks and keep a Fenwick tree that answers "largest `dp` among keys of rank at most r" and accepts point updates that only raise values. Processing indexes left to right guarantees that only `j < i` are in the tree.

If every number is negative the best choice is a single element, which the recurrence already produces (`max(0, ...)` adds nothing).

## Steps

1. Compute `key[i] = nums[i] - i`, sort the distinct keys and map each to a rank `1..m`.
2. For each `i` from left to right: query the prefix maximum up to `key[i]`'s rank, set `cur = nums[i] + max(0, that)`, update the tree at that rank with `cur`, and track the overall maximum.
3. Return the overall maximum. Sums reach about `10^14`, so use 64-bit integers.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).

# 1031. Maximum Sum of Two Non-Overlapping Subarrays

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose two contiguous blocks of fixed lengths `firstLen` and `secondLen` from an array of non-negative numbers, without overlap and in either order, and maximise the sum of both blocks.

## Idea

Fix the order first: a block of length `L` on the left, a block of length `M` on the right. Slide the right block across the array. For each position, the best partner is the largest `L`-block that ends at or before the right block starts, and that "best so far" value only grows as we move right, so it can be updated in O(1) per step. Prefix sums give every window sum in O(1). Run this once for each order and take the larger answer.

## Steps

1. Build prefix sums `prefix[i]` = sum of the first `i` numbers.
2. For an order `(L, M)`: for every end `e` of the right window (from `L + M` to `n`), let `s = e - M` be where it starts.
   - Update `bestLeft = max(bestLeft, prefix[s] - prefix[s - L])`.
   - Update `result = max(result, bestLeft + prefix[e] - prefix[s])`.
3. Return the larger result of the orders `(firstLen, secondLen)` and `(secondLen, firstLen)`.

## Complexity

- **Time:** O(n), two linear passes.
- **Space:** O(n) for the prefix sums.

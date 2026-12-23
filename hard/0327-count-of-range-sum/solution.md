# 327. Count of Range Sum

**Difficulty:** Hard · **Tags:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap · [Problem on LeetCode](https://leetcode.com/problems/count-of-range-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous subarrays whose sum lies in the closed interval `[lower, upper]`.

## Idea

With prefix sums `P[0] = 0`, `P[j] = nums[0] + ... + nums[j-1]`, the sum of `nums[i..j-1]` is `P[j] - P[i]`. So we count pairs `i < j` with `lower <= P[j] - P[i] <= upper`. Checking every pair is O(n²).

Merge sort counts such pairs in O(n log n), the same way it counts inversions. Split the prefix array in two halves and sort each recursively (counting pairs inside each half). Pairs that cross the halves have `i` in the left and `j` in the right, and their relative order no longer matters once both halves are sorted. For each left value `P[i]` (in increasing order), the right values with `P[j] - P[i]` in range form a window `[a, b)` of the sorted right half, and both window ends only move forward as `P[i]` grows. So counting the crossing pairs takes linear time, then the halves are merged.

Prefix sums can exceed 32 bits (C# uses `long`; in JS they stay below 2^53 and are exact).

## Steps

1. Build the prefix array of length `n + 1`.
2. `sortCount(lo, hi)`: if the range has one element, return 0. Otherwise recurse on both halves, then:
   1. With pointers `a = b = mid`, for each `i` in the left half move `a` past right values `< P[i] + lower`, and `b` past values `<= P[i] + upper`; add `b - a`.
   2. Merge the two sorted halves.
3. Return `sortCount(0, n + 1)`.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the prefix and merge buffers.

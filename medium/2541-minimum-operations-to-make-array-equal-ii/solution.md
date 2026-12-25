# 2541. Minimum Operations to Make Array Equal II

**Difficulty:** Medium · **Tags:** Array, Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation on `nums1` adds `k` at one index and subtracts `k` at another. Find the fewest operations that turn `nums1` into `nums2`, or `-1` if it cannot be done.

## Idea

Look at the gap `d = nums1[i] - nums2[i]` at each index. Each operation changes one gap by `+k` and another by `-k`, so:

- every gap must be a multiple of `k`, otherwise index `i` can never be fixed;
- the total surplus (sum of positive gaps) must equal the total deficit (sum of negative gaps), because the operation keeps the total unchanged.

When both hold, every operation can take `k` from a surplus index and give it to a deficit index, and no operation can do better than closing `k` of surplus, so the answer is `surplus / k`. The case `k = 0` is special: nothing can change, so the arrays must already be equal.

## Steps

1. If `k == 0`, return `0` when the arrays are equal and `-1` otherwise.
2. For each index, compute `d`; return `-1` if `d % k != 0`; add `d` to `down` when positive, `-d` to `up` when negative.
3. Return `down / k` if `up == down`, else `-1` (as a 64-bit integer).

## Complexity

- **Time:** O(n).
- **Space:** O(1).

# 1775. Equal Sum Arrays With Minimum Number of Operations

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/equal-sum-arrays-with-minimum-number-of-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays hold values from 1 to 6. One operation replaces any single value (in either array) with any value from 1 to 6. Find the fewest operations that make the two sums equal, or -1 if that cannot happen.

## Idea

Call the array with the smaller sum the low side. The gap `diff` can only shrink by raising a low-side value (best: up to 6, closing `6 - x`) or lowering a high-side value (best: down to 1, closing `y - 1`). Each element is touched at most once in an optimal plan, so every element offers one "gain" between 0 and 5. To use as few operations as possible, spend the biggest gains first; a gain can also be used partially, so overshooting is never a problem. Gains are tiny integers, so a count per gain value replaces sorting.

It is impossible exactly when one array is more than six times longer than the other: the long one's minimum sum then exceeds the short one's maximum.

## Steps

1. If `6 * len(a) < len(b)` for either order, return -1.
2. Swap so that `nums1` has the smaller sum; `diff = sum2 - sum1`.
3. Count gains: `6 - x` for each `x` in `nums1`, `y - 1` for each `y` in `nums2`.
4. For `g` from 5 down to 1, take `min(count[g], ceil(diff / g))` operations and reduce `diff`.
5. Stop when `diff <= 0` and return the number of operations.

## Complexity

- **Time:** O(n + m), one pass to sum and count, then 5 steps.
- **Space:** O(1), six counters.

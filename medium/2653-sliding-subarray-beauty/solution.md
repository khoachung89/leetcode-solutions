# 2653. Sliding Subarray Beauty

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/sliding-subarray-beauty/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every window of `k` consecutive elements, report its "beauty": the `x`-th smallest value of the window if that value is negative, and 0 otherwise.

## Idea

Sorting each window would cost O(k log k) per window. The values, however, are limited to `[-50, 50]`, and only negative values can ever be a beauty. Keep a count of how many times each negative value `-50..-1` is in the current window; sliding the window is one increment and one decrement. To find the `x`-th smallest, walk the 50 counters from -50 upward until the running total reaches `x`; if it never does, fewer than `x` negatives are present, and the `x`-th smallest is non-negative, so the beauty is 0.

## Steps

1. Keep `cnt[0..49]`, where `cnt[v + 50]` counts value `v` in the window.
2. For each index `i`: add `nums[i]` if negative; if `i >= k`, remove `nums[i - k]` if negative.
3. Once `i >= k - 1`, scan `cnt` from the left with a running sum; the first bucket where the sum reaches `x` gives the beauty `b - 50`; otherwise the beauty is 0.
4. Return the list of beauties.

## Complexity

- **Time:** O(n · 50) = O(n).
- **Space:** O(1) besides the output (50 counters).

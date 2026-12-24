# 3430. Maximum and Minimum Sums of at Most Size K Subarrays

**Difficulty:** Hard · **Tags:** Array, Math, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Over every subarray of length at most `k`, add its largest element plus its smallest element, and return the total.

## Idea

This is the classic "sum of subarray maximums" contribution trick with one extra twist, the length cap.

For the maximum: with a monotonic stack find, for each `i`, how many start positions `a` (from `i` back to just after the previous element `>= nums[i]`) and end positions `b` (from `i` up to just before the next element `> nums[i]`) keep `nums[i]` as the maximum. Using `>=` on one side and `>` on the other assigns each subarray with a repeated maximum to exactly one index.

Without the cap, `nums[i]` would be counted `a * b` times. With it, we need the number of pairs `(x, y)`, `0 <= x < a`, `0 <= y < b`, with `x + y + 1 <= k`. Sum over `x`: each `x` allows `min(b, k - x)` values of `y`. For small `x` that is just `b` (a rectangle part); after that it decreases by one per step (an arithmetic series). Both parts have closed forms, so each index costs O(1).

The minimum is handled the same way with the comparisons reversed.

## Steps

1. For the maximum, compute `left[i]` and `right[i]` with two monotonic-stack passes (ties: stop at `>=` going left, at `>` going right).
2. Add `nums[i] * pairs(left[i], right[i])`, where `pairs` counts `(x, y)` with `x + y <= k - 1` in O(1).
3. Repeat with reversed comparisons for the minimum and add both totals.

## Complexity

- **Time:** O(n).
- **Space:** O(n).

The total can reach about `6 * 10^15`, inside both C#'s `long` and the exact range of JavaScript numbers.

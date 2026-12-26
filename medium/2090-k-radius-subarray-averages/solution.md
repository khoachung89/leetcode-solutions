# 2090. K Radius Subarray Averages

**Difficulty:** Medium · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/k-radius-subarray-averages/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each index, take the window of `k` elements on each side plus the element itself and report its average rounded down; where the window would stick out of the array, report `-1`.

## Idea

All windows have the same width `2k + 1`, and moving the centre one step right adds one element on the right and drops one on the left. Keeping a running window sum gives every average in O(1) after the first.

The sum can reach about 10^10, so it needs a 64-bit integer in C# (JavaScript doubles hold it exactly). `2k + 1` can also exceed the array length, in which case every answer is `-1`.

## Steps

1. Fill the result with `-1`. If `2k + 1 > n`, return it.
2. Sum the first `2k + 1` elements: that is the window for centre `k`.
3. For each centre `i` from `k` to `n - k - 1`: for `i > k`, add `nums[i + k]` and subtract `nums[i - k - 1]`; store `window / (2k + 1)` (integer division).

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.

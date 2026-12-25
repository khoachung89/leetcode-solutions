# 3914. Minimum Operations to Make Array Non Decreasing

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
An operation adds the same positive amount `x` to every element of one contiguous block. Make the array non-decreasing while keeping the sum of all the `x` values used as small as possible.

## Idea
Look at the differences `d[i] = nums[i] - nums[i-1]`. The array is non-decreasing exactly when every `d[i] >= 0`. Adding `x` to `nums[l..r]` raises `d[l]` by `x` and, if `r < n - 1`, lowers `d[r+1]` by `x`; nothing else changes.
- **Lower bound:** an operation costing `x` raises the total of the negative parts by at most `x`, so we must pay at least `sum of max(0, nums[i-1] - nums[i])`.
- **Achievable:** for each drop at `i`, add exactly the drop to the suffix `nums[i..n-1]`. A suffix has no right end, so it fixes `d[i]` without creating a new drop.

So the answer is the sum of all drops. It can reach about 10^14, so use 64 bits.

## Steps
1. `total = 0`.
2. For each `i >= 1` with `nums[i-1] > nums[i]`, add `nums[i-1] - nums[i]`.
3. Return `total`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).

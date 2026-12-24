# 1330. Reverse Subarray To Maximize Array Value

**Difficulty:** Hard · **Tags:** Array, Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The value of an array is the sum of absolute differences between neighbours. You may reverse one contiguous piece of the array (or nothing); return the largest value you can reach.

## Idea

Reversing `nums[l..r]` keeps every difference inside the piece (they are just read backwards). Only the two boundary pairs change: `(nums[l-1], nums[l])` and `(nums[r], nums[r+1])` become `(nums[l-1], nums[r])` and `(nums[l], nums[r+1])`. So the answer is the base value plus the best gain from rewiring the boundaries.

- **Piece touching an end** (`l = 0` or `r = n-1`): only one pair changes, so try every pair in O(n).
- **Piece strictly inside:** call the two boundary pairs `(a, b)` and `(c, d)`. Think of each pair as an interval on the number line. Rewiring to `|a - c| + |b - d|` gains nothing if the intervals overlap, and gains exactly `2 · (gap between the intervals)` if they are disjoint. The largest gap is `max over pairs of min(pair) - min over pairs of max(pair)`, so the best inside gain is `2 · (maxOfMins - minOfMaxs)` when positive.

## Steps

1. `base` = sum of `|nums[i] - nums[i+1]|`.
2. For every pair `(a, b) = (nums[i], nums[i+1])`:
   - gain from reversing the prefix up to `i`: `|nums[0] - b| - |a - b|`;
   - gain from reversing the suffix from `i+1`: `|a - nums[n-1]| - |a - b|`;
   - track `maxOfMins = max(min(a, b))` and `minOfMaxs = min(max(a, b))`.
3. Inside gain: `2 · (maxOfMins - minOfMaxs)`.
4. Return `base + max(0, all gains)`.

## Complexity

- **Time:** O(n), two linear passes.
- **Space:** O(1).

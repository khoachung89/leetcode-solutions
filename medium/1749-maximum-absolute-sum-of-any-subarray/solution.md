# 1749. Maximum Absolute Sum of Any Subarray

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all subarrays (the empty one included), find the largest absolute value of the subarray's sum.

## Idea

Write `pre[k]` for the sum of the first `k` elements, with `pre[0] = 0`. Every subarray sum is `pre[j] - pre[i]` for some `i < j`, so its absolute value is the distance between two prefix sums. The largest possible distance is `max(pre) - min(pre)`, and it is always reached: take the subarray between the positions of the minimum and the maximum, in whichever order they come (if the maximum comes first the sum is negative, but its absolute value is the same). So one pass that tracks the largest and smallest prefix sum is enough.

The same answer also comes from running Kadane's algorithm twice, once for the largest sum and once for the smallest, and taking the larger absolute value.

## Steps

1. Start with `hi = lo = cur = 0` (the empty prefix).
2. For each element add it to `cur`, then update `hi = max(hi, cur)` and `lo = min(lo, cur)`.
3. Return `hi - lo`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

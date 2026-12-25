# 3976. Maximum Subarray Sum After Multiplier

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Apply one operation to one non-empty contiguous segment: either multiply every element by `k`, or divide every element by `k` rounding towards zero. Then report the best non-empty subarray sum of the changed array.

## Idea

Only the part of the changed segment that lies inside the summed subarray matters, and that overlap is itself a contiguous block. It can be assumed non-empty: one element alone can always be changed without loss (multiply a non-negative one, divide a negative one), so a plan with no overlap is never better.

So, per operation, look for the best subarray that consists of three consecutive phases: plain elements, transformed elements (at least one), plain elements. That is Kadane's algorithm with three states, each "best sum of such a subarray ending at index i":

- `before`: still in the first plain phase (ordinary Kadane);
- `inside`: in the transformed phase, `max(inside, before, 0) + f(x)`;
- `after`: back to plain values, `max(after, inside) + x`.

The answer is the best `inside` or `after` over all positions, for both operations. Products reach 10^10, so use 64-bit integers.

## Steps

1. For `f(x) = x · k` and for `f(x) = trunc(x / k)` run the three-state scan.
2. Update `inside` and `after` from the previous values before updating `before`.
3. Track the maximum of `inside` and `after`; return the larger result of the two runs.

## Complexity

- **Time:** O(n), two linear passes.
- **Space:** O(1).

# 2281. Sum of Total Strength of Wizards

**Difficulty:** Hard · **Tags:** Array, Stack, Monotonic Stack, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/sum-of-total-strength-of-wizards/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every contiguous subarray of a positive integer array, multiply its minimum by its sum; add these products over all subarrays and return the result modulo `10^9 + 7`.

## Idea

There are O(n^2) subarrays, so instead of enumerating them, group them by which element is their minimum. For element `i`, let `l` be the nearest index to the left with a strictly smaller value and `r` the nearest index to the right with a smaller-or-equal value (a monotonic stack gives both in one pass). Then `strength[i]` is the minimum of exactly the subarrays `[a, b]` with `l < a <= i <= b < r`, and the asymmetric strict / non-strict choice makes sure a subarray with a repeated minimum is counted once (by its rightmost minimum).

The contribution of `i` is `strength[i]` times the sum of all those subarray sums. With prefix sums `pre[k] = strength[0] + ... + strength[k-1]`, a subarray sum is `pre[b+1] - pre[a]`, so

`sum over a, b = (i - l) * sum(pre[i+1..r]) - (r - i) * sum(pre[l+1..i])`,

because each `pre[b+1]` is paired with all `i - l` choices of `a` and each `pre[a]` with all `r - i` choices of `b`. The two inner sums are ranges of `pre`, so a second prefix array `pp[k] = pre[0] + ... + pre[k-1]` answers each in O(1).

All arithmetic is done modulo `10^9 + 7`. Watch for negative differences (add the modulus back) and for overflow: in JavaScript the product of two residues exceeds `2^53`, so JS/TS use `BigInt`; C# uses `long`.

## Steps

1. Monotonic stack: `left[i]` = previous strictly smaller index (or -1), `right[i]` = next smaller-or-equal index (or n).
2. Build `pre` (length n+1) and `pp` (length n+2), both modulo M.
3. For each `i`, add `strength[i] * ((i - l) * (pp[r+1] - pp[i+1]) - (r - i) * (pp[i+1] - pp[l+1]))` modulo M.
4. Return the total.

## Complexity

- **Time:** O(n): one stack pass and a few linear passes.
- **Space:** O(n) for the boundaries and the prefix arrays.

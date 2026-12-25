# 3862. Find the Smallest Balanced Index

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-smallest-balanced-index/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An index is balanced when the sum of everything before it equals the product of everything after it (an empty sum is 0, an empty product is 1). Return the first balanced index, or `-1`. All values are positive.

## Idea

Recomputing both sides for every index costs O(n²). Instead, precompute suffix products from the right and sweep a running prefix sum from the left, comparing the two at each index.

The catch is size: a product of up to 10^5 values near 10^9 is astronomically large. But the left sum can never exceed `10^5 · 10^9 = 10^14`, so any product above that can never match. We clamp: once the suffix product would exceed `CAP = 10^15`, store `CAP + 1` instead. Since all values are at least 1, products only grow leftwards, so a clamped value stays "too big" for every index further left. Checking `suffix > CAP / nums[i]` before multiplying avoids overflow in C# and loss of precision in JavaScript (everything stays below 2^53).

## Steps

1. `suffix[n] = 1`; for `i` from `n - 1` down to 0, `suffix[i] = suffix[i+1] · nums[i]`, or `CAP + 1` if that would pass `CAP`.
2. `left = 0`; for `i` from 0: if `left == suffix[i + 1]`, return `i`; else `left += nums[i]`.
3. Return `-1`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the suffix products.

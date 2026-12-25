# 2909. Minimum Sum of Mountain Triplets II

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-sum-of-mountain-triplets-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same task as part I (choose `i < j < k` with the middle value strictly above both outer values, minimise the sum, or `-1`), but the array can now hold up to 10^5 values, so the quadratic scan is too slow.

## Idea

For each candidate peak `j` the best outer values are the minimum before `j` and the minimum after `j`. Both can be known in O(1) per peak: precompute an array of suffix minimums once from the right, and carry a running prefix minimum while sweeping from the left. Then each peak is checked in constant time.

## Steps

1. Build `suffixMin[i] = min(nums[i..n-1])` from right to left.
2. Sweep `j` from 1 to `n - 2` with `prefixMin = min(nums[0..j-1])`.
3. If `prefixMin < nums[j]` and `suffixMin[j+1] < nums[j]`, update the answer with their sum plus `nums[j]`.
4. Fold `nums[j]` into `prefixMin` and continue; return `-1` if the answer was never set.

## Complexity

- **Time:** O(n), two linear passes.
- **Space:** O(n) for the suffix minimums.

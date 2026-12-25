# 3788. Maximum Score of a Split

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-of-a-split/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Cut the array into a non-empty left part and a non-empty right part. The score of a cut is the sum of the left part minus the smallest value of the right part. Return the best score over all cuts.

## Idea
For each cut position we need two numbers: a running sum of the left side and the minimum of the right side. The running sum grows naturally from left to right; the right-side minimum is a **suffix minimum**, which one backward pass precomputes for every position. Then each cut is scored in O(1).

## Steps
1. Build `suffixMin[i] = min(nums[i..n-1])` from right to left.
2. Walk `i` from `0` to `n - 2`, keeping `prefix = nums[0] + ... + nums[i]`.
3. Track the maximum of `prefix - suffixMin[i + 1]`.

## Complexity
- **Time:** O(n), two passes.
- **Space:** O(n) for the suffix minima.

# 3904. Smallest Stable Index II

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/smallest-stable-index-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For every index `i`, take the largest value from the start up to `i` and subtract the smallest value from `i` to the end. Find the first index where this difference is at most `k`, or `-1` if there is none (array length up to 10^5).

## Idea
Both quantities are running extremes: the largest value of a prefix grows as `i` moves right, the smallest value of a suffix can be precomputed from the right. One backward pass stores every suffix minimum, then one forward pass keeps the prefix maximum and stops at the first index that fits. This avoids rescanning both sides for every index (which would be O(n^2)).

## Steps
1. Walk from the right and store `suffixMin[i]` = the minimum of `nums[i..n-1]`.
2. Walk from the left, keeping `prefixMax` = the maximum of `nums[0..i]`.
3. Return the first `i` with `prefixMax - suffixMin[i] <= k`; return `-1` if the loop ends.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the suffix minima.

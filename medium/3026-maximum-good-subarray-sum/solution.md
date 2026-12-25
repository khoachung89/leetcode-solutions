# 3026. Maximum Good Subarray Sum

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-good-subarray-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A subarray is good when its first and last elements differ by exactly `k` in absolute value. Return the largest sum of a good subarray, or 0 if there is none.

## Idea

The sum of `nums[i..j]` is `prefix[j + 1] - prefix[i]`. Fix the right end `j`: the left end must hold the value `nums[j] - k` or `nums[j] + k`, and to maximise the sum we want the **smallest** `prefix[i]` over such positions. So keep a hash map from value to the smallest prefix sum seen just before an occurrence of that value. Because the answer may be negative, track "no good subarray yet" separately instead of starting at 0.

## Steps

1. `minBefore = {}`, `prefix = 0`, `best = none`.
2. For each `v = nums[j]`: record `minBefore[v] = min(minBefore[v], prefix)` (the prefix before `j`), then add `v` to `prefix`.
3. For `start` in `v - k` and `v + k`, if `start` is in the map, try `prefix - minBefore[start]`.
4. Return `best`, or 0 if no candidate was found.

Recording `v` before the lookup would let `i == j`, but since `k >= 1` a value never pairs with itself.

## Complexity

- **Time:** O(n) average.
- **Space:** O(n) for the map.

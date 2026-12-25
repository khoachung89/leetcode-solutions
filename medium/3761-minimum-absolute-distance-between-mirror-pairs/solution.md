# 3761. Minimum Absolute Distance Between Mirror Pairs

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math · [Problem on LeetCode](https://leetcode.com/problems/minimum-absolute-distance-between-mirror-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A pair of indexes `i < j` is a mirror pair when reversing the digits of `nums[i]` (dropping any leading zeros this creates) gives `nums[j]`. Return the smallest `j - i` over all mirror pairs, or `-1` if there is none.

## Idea

For a fixed `j` the closest partner is the latest `i < j` whose reversed value equals `nums[j]`. So scan left to right and keep a map from "reversed value" to the latest index that produced it. At index `j`, look up `nums[j]` first, then store `reverse(nums[j])` with index `j`. Looking up before storing keeps `i < j`.

## Steps

1. Keep a map `last` from a reversed value to the latest index.
2. For each `j`: if `nums[j]` is in `last`, update the answer with `j - last[nums[j]]`.
3. Store `last[reverse(nums[j])] = j`.
4. Return the minimum found, or `-1`.

## Complexity

- **Time:** O(n * d) for d digits per number
- **Space:** O(n)

# 2364. Count Number of Bad Pairs

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-bad-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A pair of indices `i < j` is bad when the gap between the indices differs from the gap between the values (`j - i != nums[j] - nums[i]`). Count the bad pairs.

## Idea

Checking all pairs is O(n²). Move each index to the same side as its value: `j - i == nums[j] - nums[i]` is the same as `nums[i] - i == nums[j] - j`. So a pair is good exactly when both indices have the same key `nums[k] - k`. Counting good pairs is easy with a hash map of key frequencies, and bad pairs are the complement: of the `j` earlier indices, all except the ones sharing `j`'s key are bad.

## Steps

1. Keep a map `key -> how many earlier indices have that key`, and `bad = 0`.
2. For each `j`: `key = nums[j] - j`; `good = map[key]`; add `j - good` to `bad`; increment `map[key]`.
3. Return `bad` (a 64-bit value: up to about n²/2).

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the map.

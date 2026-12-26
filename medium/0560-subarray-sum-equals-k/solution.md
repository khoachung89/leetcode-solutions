# 560. Subarray Sum Equals K

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/subarray-sum-equals-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous non-empty subarrays whose elements add up to `k`. The array may contain negative numbers.

## Idea

The sum of `nums[i..j]` is `prefix[j+1] - prefix[i]`. So a subarray ending at `j` sums to `k` exactly when some earlier prefix equals `prefix[j+1] - k`. Keep a hash map from prefix value to how many times it has appeared; each step adds the count for `prefix - k`. Negative numbers rule out a sliding window, because the sum does not grow as the window widens, but this counting works for any values.

## Steps

1. Start with `seen = {0: 1}` (the empty prefix), `prefix = 0`, `count = 0`.
2. For each `x`: `prefix += x`; `count += seen[prefix - k]` (0 if absent); then `seen[prefix] += 1`.
3. Return `count`.

Looking up before inserting keeps a prefix from pairing with itself, which would be an empty subarray.

## Complexity

- **Time:** O(n) with O(1) average map operations.
- **Space:** O(n) for the map.

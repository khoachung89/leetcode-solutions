# 2122. Recover the Original Array

**Difficulty:** Hard · **Tags:** Array, Hash Table, Two Pointers, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/recover-the-original-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A hidden array `arr` and a hidden positive integer `k` produced two arrays, every value shifted down by `k` and every value shifted up by `k`; both were mixed into one shuffled array. Given that mix, return any `arr` that could have produced it.

## Idea

After sorting, the smallest value must be a "low" (`arr[i] - k`), and its partner `arr[i] + k` is the smallest value plus `2k`. So `2k` is `nums[i] - nums[0]` for some `i`: at most `n - 1` candidates, and only positive even differences count (k is a positive integer).

For a fixed `d = 2k`, check the candidate greedily: the smallest unused value can only be a low (anything smaller is used), so it must pair with an unused value exactly `d` larger. Because lows are taken in increasing order, their partners are found in increasing order too, so one pointer `j` that only moves forward finds them. If every low finds a partner, the answer is `low + d/2` for each pair.

## Steps

1. Sort `nums`.
2. For each `i >= 1`, let `d = nums[i] - nums[0]`; skip it if it is 0, odd, or already tried.
3. Walk `lo` over unused indexes in order; advance `j` past used indexes and values below `nums[lo] + d`; if `nums[j]` is not exactly `nums[lo] + d`, this `d` fails.
4. Otherwise mark `j` used, record `nums[lo] + d/2`, and continue. If all lows match, return the record.

## Complexity

- **Time:** O(n log n + n^2): up to `n - 1` candidates, each checked in O(n) with the two pointers.
- **Space:** O(n) for the used flags and the answer.

## Tests

Several `arr` (and `k`) can fit one input, so the tests use the `recoveredArray` validator: the answer must have `n/2` values, and with `k = min(arr) - min(nums)` (the only possible k) shifting every value down and up by `k` must give exactly the input multiset, with `k > 0`. Extra cases include repeated values, the largest values, a 1000-value random mix, and many duplicates with a small `k`.

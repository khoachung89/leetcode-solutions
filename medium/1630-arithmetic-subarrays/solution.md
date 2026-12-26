# 1630. Arithmetic Subarrays

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/arithmetic-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query `[l[i], r[i]]`, decide whether the elements `nums[l[i]..r[i]]` can be reordered into an arithmetic progression (every two neighbours differ by the same amount).

## Idea

The obvious check sorts each range and compares neighbouring differences, O(k log k) per query, which is already fast enough. We can skip the sort: if the range can form a progression, its smallest and largest values are the two ends, so the common difference must be `d = (max - min) / (k - 1)`. Then the range works exactly when every value lands on one of the `k` steps `min, min + d, ..., max` and no step is used twice (k values, k steps, all distinct, so every step is filled).

## Steps

For each query:

1. Find `min` and `max` of the range. If they are equal, every value is the same: answer true.
2. If `max - min` is not divisible by `k - 1`, answer false. Otherwise `d = (max - min) / (k - 1)`.
3. Walk the range: each `v` must satisfy `(v - min) % d == 0` and must not repeat (checked with a set). Any failure gives false.
4. Otherwise answer true.

## Complexity

- **Time:** O(k) per query, O(n · m) in total for m queries.
- **Space:** O(k) for the set.

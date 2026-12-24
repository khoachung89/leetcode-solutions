# 3739. Count Subarrays With Majority Element II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Divide and Conquer, Segment Tree, Merge Sort, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-majority-element-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the subarrays in which `target` fills strictly more than half of the positions, for arrays up to 10^5 long (so the answer can exceed 32 bits).

## Idea

Replace every element by `+1` if it equals `target` and `-1` otherwise. A subarray is good exactly when its sum is positive. With prefix sums `P[0] = 0, P[1], ..., P[n]`, the subarray `(i, j]` is good when `P[j] > P[i]`. So for each `j` we need the number of earlier prefixes strictly smaller than `P[j]`.

A Fenwick tree or merge sort would do this in O(n log n), but there is a simpler O(n) trick: consecutive prefix sums differ by exactly 1. Keep `cnt[v]` (how many earlier prefixes equal `v`) and `below` (how many are smaller than the current balance).

- Step up from `b` to `b + 1`: the prefixes equal to `b` become smaller than the new balance, so `below += cnt[b]`.
- Step down from `b` to `b - 1`: the prefixes equal to `b - 1` are no longer smaller, so `below -= cnt[b - 1]`.

After the update, `below` is the number of good subarrays ending here; then record the new prefix in `cnt`.

## Steps

1. `cnt` is an array offset by `n` (balances range over `-n..n`); `cnt[0] = 1` for the empty prefix.
2. For each element update `bal` and `below` as above, add `below` to the answer, then `cnt[bal]++`.
3. Return the answer (64-bit).

## Complexity

- **Time:** O(n).
- **Space:** O(n).

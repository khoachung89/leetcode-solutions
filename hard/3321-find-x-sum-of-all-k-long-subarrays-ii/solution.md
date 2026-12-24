# 3321. Find X-Sum of All K-Long Subarrays II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Sliding Window, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The same x-sum of every `k`-long window as in part I, but with up to 10^5 elements, so each window cannot be counted from scratch.

## Idea

When the window slides, only two values change frequency. Think of each present value as a pair (frequency, value); the x-sum is the total `frequency * value` of the `x` largest pairs. Over the whole run at most about `2n` different pairs ever appear, so a first pass collects them all, sorts them from highest to lowest priority, and gives each a fixed position. A Fenwick tree over those positions storing a count and a sum then answers "sum of the first `x` present pairs" with one binary-lifting descent plus one prefix sum.

## Steps

1. Rank the distinct values. Encode a pair as `freq * m + rank(value)` so a bigger key means higher priority.
2. Pass 1: slide the window once, recording every pair with frequency at least 1. Sort the keys in descending order and map each to a position 1..size.
3. Pass 2: slide again. When a value's frequency changes, remove its old pair from the Fenwick tree (count -1, sum -f*v) and insert the new one.
4. For each full window, descend the Fenwick tree to the longest prefix holding fewer than `x` pairs; the x-sum is the prefix sum through the next position (or the whole tree when fewer than `x` pairs exist).

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).

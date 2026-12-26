# 347. Top K Frequent Elements

**Difficulty:** Medium · **Tags:** Array, Hash Table, Divide and Conquer, Sorting, Heap (Priority Queue), Bucket Sort, Counting, Quickselect · [Problem on LeetCode](https://leetcode.com/problems/top-k-frequent-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the `k` values that occur most often in an integer array, in any order. The answer is guaranteed to be unique.

## Idea

First count occurrences with a hash map. Sorting the distinct values by count would cost O(m log m), and a size-k heap O(m log k). But a frequency is a whole number between 1 and `n`, so values can be dropped into buckets indexed by their frequency, like counting sort. Reading the buckets from `n` down to 1 yields values in decreasing frequency; stop after `k` of them. That is linear time.

## Steps

1. Count each value in a hash map.
2. Create `n + 1` empty buckets; put each distinct value `x` into `buckets[count[x]]`.
3. Walk `f` from `n` down to 1, appending the values of `buckets[f]` to the answer; return as soon as it holds `k` values.

## Complexity

- **Time:** O(n): counting, filling buckets and the scan are all linear.
- **Space:** O(n) for the map and the buckets.

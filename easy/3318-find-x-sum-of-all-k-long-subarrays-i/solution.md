# 3318. Find X-Sum of All K-Long Subarrays I

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sliding Window, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every window of `k` consecutive elements, keep only the `x` values that occur most often (a bigger value wins a tie in count), and add up all their occurrences in the window. A window with fewer than `x` distinct values keeps everything.

## Idea

The inputs are tiny (at most 50 elements), so each window can be handled from scratch: count it, rank the distinct values by (count, value) and sum the best `x`.

## Steps

1. For each start index, count the values in `nums[start .. start + k - 1]`.
2. Sort the (value, count) pairs by count descending, then value descending.
3. Add `value * count` for the first `x` pairs and record the sum.

## Complexity

- **Time:** O((n - k + 1) * k log k).
- **Space:** O(k) for the counts of one window.

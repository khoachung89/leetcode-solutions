# 3835. Count Subarrays With Cost Less Than or Equal to K

**Difficulty:** Medium · **Tags:** Array, Queue, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-cost-less-than-or-equal-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The cost of a subarray is (its maximum minus its minimum) times its length. Count the subarrays whose cost is at most `k`.

## Idea

Widening a subarray never lowers its max, never raises its min and always increases its length, so the cost can only grow. Therefore, for a fixed right end, the valid left ends form a suffix `[left, right]`, and `left` never moves backwards as `right` advances: a sliding window.

The window needs its current max and min at every step. Two monotonic deques of indices give both in O(1) amortized: one keeps values in decreasing order (front = max), the other in increasing order (front = min). When `left` passes an index at a deque's front, drop it.

The cost can reach about `10^9 · 10^5 = 10^14`, and the count can exceed `2^31`, so use 64-bit integers (both stay exact as JavaScript doubles).

## Steps

1. For each `right`, push it into both deques after popping elements it dominates.
2. While `(max - min) · (right - left + 1) > k`, move `left` forward and drop deque fronts that fell out.
3. Add `right - left + 1` to the answer.

## Complexity

- **Time:** O(n): each index enters and leaves each deque once, and `left` only moves forward.
- **Space:** O(n) for the deques.

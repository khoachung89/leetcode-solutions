# 862. Shortest Subarray with Sum at Least K

**Difficulty:** Hard · **Tags:** Array, Binary Search, Queue, Sliding Window, Heap (Priority Queue), Prefix Sum, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the length of the shortest non-empty contiguous subarray whose sum is at least `k`, or `-1` if none exists. The array may contain negative numbers.

## Idea

With negative numbers a plain sliding window breaks: shrinking or growing the window no longer moves the sum in a known direction. Switch to prefix sums `P`: the subarray `(i, j]` has sum `P[j] - P[i]`, and for each end `j` we want the largest `i < j` with `P[i] <= P[j] - k`.

Two observations let us keep only useful starts in a deque:

1. **Dominated starts.** If `i1 < i2` and `P[i1] >= P[i2]`, start `i1` is never better than `i2`: it gives a smaller sum and a longer window. So when `j` arrives we pop from the back every start with `P >= P[j]`. The deque then holds increasing indices with strictly increasing prefix values.
2. **Finished starts.** If the front start `i` already satisfies `P[j] - P[i] >= k`, record `j - i` and drop `i`: any later end would give a longer window from that start.

Every index enters and leaves the deque once, so the whole scan is linear.

## Steps

1. Build `P` with `P[0] = 0`.
2. For `j` from 0 to `n`:
   - while the front `i` has `P[j] - P[i] >= k`, update the answer with `j - i` and pop it;
   - while the back has `P >= P[j]`, pop it;
   - push `j`.
3. Return the best length, or `-1` if none was found.

## Complexity

- **Time:** O(n): each index is pushed and popped at most once.
- **Space:** O(n) for the prefix sums and the deque.

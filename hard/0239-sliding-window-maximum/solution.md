# 239. Sliding Window Maximum

**Difficulty:** Hard · **Tags:** Array, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue, Range Minimum/Maximum Query · [Problem on LeetCode](https://leetcode.com/problems/sliding-window-maximum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A window of fixed width `k` slides across an integer array one step at a time; report the largest value inside the window at every position.

## Idea

Rescanning each window costs O(n·k). A heap gets O(n log n) but needs lazy deletion of values that left the window. The linear solution keeps a **monotonic deque** of indices:

- If a new value `x` arrives and an older value `y <= x` is still in the window, `y` can never be the maximum again: `x` is at least as large and will stay in the window longer. So `y` can be thrown away.
- Throwing away every such value from the back keeps the deque's values **strictly decreasing** from front to back. The front is therefore always the maximum of the window.
- The front index is removed when it falls out of the window (index `<= i - k`).

Each index is pushed once and popped at most once, so the total work is linear.

## Steps

1. For each index `i`:
   1. Pop indices from the back while their value is `<= nums[i]`.
   2. Push `i` to the back.
   3. If the front index is `<= i - k`, pop it from the front.
   4. Once `i >= k - 1`, append `nums[front]` to the result.
2. Return the result.

## Complexity

- **Time:** O(n), every index enters and leaves the deque at most once.
- **Space:** O(k) for the deque (O(n) in the array-backed versions), plus the output.

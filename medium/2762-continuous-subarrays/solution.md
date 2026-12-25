# 2762. Continuous Subarrays

**Difficulty:** Medium · **Tags:** Array, Queue, Sliding Window, Heap (Priority Queue), Ordered Set, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/continuous-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous subarrays in which any two values differ by at most 2, that is, whose maximum minus minimum is at most 2.

## Idea

The property is closed under shrinking: if a window is fine, every window inside it is fine. So for each right end there is a smallest valid left end, and it never moves backwards as the right end grows. That is a sliding window, and every start between `left` and `right` gives a valid subarray ending at `right`, adding `right - left + 1` to the count. To know the window's max and min in O(1), keep two monotonic deques of indices: one with decreasing values (front = max) and one with increasing values (front = min).

## Steps

1. For each `right`: pop from the back of the max deque every index whose value is `<= nums[right]`, then push `right`; do the same, mirrored, on the min deque.
2. While `nums[maxFront] - nums[minFront] > 2`, advance `left` and drop deque fronts that fall before `left`.
3. Add `right - left + 1` to the answer (it can exceed 32 bits).

## Complexity

- **Time:** O(n); each index enters and leaves each deque once.
- **Space:** O(n) for the deques.

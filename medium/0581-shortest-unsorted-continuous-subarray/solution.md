# 581. Shortest Unsorted Continuous Subarray

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Stack, Greedy, Sorting, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/shortest-unsorted-continuous-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the shortest contiguous block which, if sorted on its own, leaves the whole array sorted in non-decreasing order. Return 0 if the array is already sorted.

## Idea

Sorting a copy and comparing works in O(n log n). To do it in O(n), ask which positions are certainly out of place. An element is out of place if something bigger appears before it (it must move left), or something smaller appears after it (it must move right). The rightmost element with a bigger value somewhere before it is the right edge of the block; symmetrically, the leftmost element with a smaller value somewhere after it is the left edge. A running maximum (left to right) and a running minimum (right to left) answer both questions in one pass each.

## Steps

1. Scan left to right keeping `runMax`. Whenever `nums[i] < runMax`, set `hi = i`; otherwise update `runMax`.
2. If `hi` never moved, return 0.
3. Scan right to left keeping `runMin`. Whenever `nums[i] > runMin`, set `lo = i`; otherwise update `runMin`.
4. Return `hi - lo + 1`.

## Complexity

- **Time:** O(n), two linear scans.
- **Space:** O(1).

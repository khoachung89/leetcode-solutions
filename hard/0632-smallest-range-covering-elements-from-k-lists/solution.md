# 632. Smallest Range Covering Elements from K Lists

**Difficulty:** Hard · **Tags:** Array, Hash Table, Greedy, Sliding Window, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given `k` sorted lists of integers, find the narrowest interval `[a, b]` that contains at least one number from every list. Between two intervals of the same width, the one with the smaller start wins.

## Idea

Keep one pointer in each list. The pointed values always form a valid choice, and the tightest interval around them is `[min, max]`. To find something narrower we must raise the minimum (lowering the maximum is impossible without going back), and the only way to raise it is to advance the pointer of the list that holds the minimum. So:

- a **min-heap** gives the current minimum and the list it came from;
- a single variable `curMax` tracks the maximum, since values only grow as pointers advance.

This is exactly a k-way merge, checking the window after each step. When the list holding the minimum runs out, no later window can include a value from it that is at least the current minimum, so we stop.

Ties: windows are checked in increasing order of their start, so updating only on a strictly smaller width keeps the earliest (smallest-start) window of each width.

## Steps

1. Push the first value of every list into a min-heap; let `curMax` be the largest of them.
2. Repeat: pop the minimum `lo` (from list `i`, position `p`).
3. If `curMax - lo` is smaller than the best width, record `[lo, curMax]`.
4. If list `i` has no element after `p`, return the best; otherwise push the next element of list `i` and update `curMax`.

## Complexity

- **Time:** O(N log k), where N is the total number of elements: each is pushed and popped at most once.
- **Space:** O(k) for the heap.

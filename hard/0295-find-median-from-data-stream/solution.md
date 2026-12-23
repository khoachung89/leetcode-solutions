# 295. Find Median from Data Stream

**Difficulty:** Hard · **Tags:** Two Pointers, Design, Sorting, Heap (Priority Queue), Data Stream · [Problem on LeetCode](https://leetcode.com/problems/find-median-from-data-stream/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a structure that receives integers one at a time (`addNum`) and can report, at any moment, the median of everything received so far (`findMedian`): the middle value, or the mean of the two middle values when the count is even.

## Idea

Keeping a sorted list makes `findMedian` O(1) but each insertion O(n). Re-sorting on every query is worse. Notice, though, that the median only depends on the **border** between the smaller half and the larger half of the numbers; the order inside each half is irrelevant.

So split the numbers into two heaps:

- `low`: a **max-heap** with the smaller half; its top is the largest small number;
- `high`: a **min-heap** with the larger half; its top is the smallest large number.

Maintain two invariants:

1. every value in `low` is ≤ every value in `high`;
2. `low` has the same size as `high`, or one more.

Then the median is `low.top` for an odd count, or the mean of `low.top` and `high.top` for an even count.

To insert while keeping both invariants, route the new number through both heaps: push it into `low`, move `low`'s maximum into `high` (now `high` surely holds the right elements for invariant 1), and if `high` became larger than `low`, move `high`'s minimum back. Each step is a couple of O(log n) heap operations.

In C# the sum of two tops is taken as `long` before halving to avoid any overflow; in Python, JavaScript and TypeScript numbers are wide enough. JavaScript has no built-in heap, so the solution includes a small binary heap.

## Steps

1. `addNum(x)`: push `x` into `low`; pop `low`'s max and push it into `high`; if `high` is larger than `low`, pop `high`'s min and push it into `low`.
2. `findMedian()`: if `low` is larger, return its top; otherwise return `(low.top + high.top) / 2`.

## Complexity

- **Time:** O(log n) for `addNum`, O(1) for `findMedian`.
- **Space:** O(n) for the stored numbers.

# 215. Kth Largest Element in an Array

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Sorting, Heap (Priority Queue), Quickselect · [Problem on LeetCode](https://leetcode.com/problems/kth-largest-element-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the value that would sit at position `k` if the array were sorted from largest to smallest (duplicates count separately), ideally without fully sorting it.

## Idea

Sorting does more work than needed: we only care which value lands at one position. Quickselect partitions the array around a pivot, as quicksort does, but then continues into only the side that contains the target position. With a random pivot the expected work halves each round, giving linear time on average.

A three-way partition (smaller / equal / larger) matters here: arrays with many equal values would make a two-way partition shrink the range by only one element per round, while the equal block lets us stop as soon as the target index falls inside it.

## Steps

1. The k-th largest is at index `target = n - k` in ascending order.
2. Keep a range `[lo, hi]` that contains `target`, starting with the whole array.
3. Pick a random pivot in the range and partition it into `< pivot`, `== pivot`, `> pivot` (Dutch national flag), giving the equal block `[lt, gt]`.
4. If `target < lt`, continue on the left part; if `target > gt`, continue on the right part; otherwise return the pivot.

The array is rearranged in place.

## Complexity

- **Time:** O(n) on average, O(n²) in the very unlikely worst case.
- **Space:** O(1) extra.

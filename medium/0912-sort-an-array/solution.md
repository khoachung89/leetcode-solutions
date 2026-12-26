# 912. Sort an Array

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Sorting, Heap (Priority Queue), Merge Sort, Bucket Sort, Radix Sort, Counting Sort · [Problem on LeetCode](https://leetcode.com/problems/sort-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Sort an integer array in ascending order without the language's built-in sort, in O(n log n) time and with as little extra memory as reasonable.

## Idea

Merge sort guarantees O(n log n) on every input, unlike a plain quicksort, which degrades to O(n^2) on sorted input or many duplicates (a common way this problem's tests break naive solutions). Split the range in half, sort each half recursively, then merge the two sorted halves by repeatedly taking the smaller front element. Allocating one scratch buffer up front and reusing it in every merge avoids creating new arrays at each level.

## Steps

1. Copy the input into `a` and allocate `buf` of the same length.
2. `sort(lo, hi)`: if the range has at most one element, return.
3. Sort `[lo, mid)` and `[mid, hi)`.
4. Merge them into `buf[lo..hi)` with two pointers (taking from the left half on ties), then copy back into `a`.
5. Return `a`.

## Complexity

- **Time:** O(n log n): log n levels, O(n) merge work per level.
- **Space:** O(n) for the buffer (plus O(log n) recursion depth).

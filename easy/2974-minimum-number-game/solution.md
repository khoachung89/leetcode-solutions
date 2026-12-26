# 2974. Minimum Number Game

**Difficulty:** Easy · **Tags:** Array, Sorting, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players repeatedly take the two smallest numbers from an even-length array; the second player's number (the larger of the pair) is written to the output first, then the first player's. Return the output.

## Idea

Each round consumes the two smallest remaining values, so the rounds simply walk through the sorted array two at a time. Within a pair, the larger value comes first. That means: sort, then swap every adjacent pair `(0,1), (2,3), ...`. No heap is needed.

## Steps

1. Sort a copy of `nums` ascending.
2. For `i = 0, 2, 4, ...`, swap `arr[i]` and `arr[i+1]`.
3. Return the array.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the copy (O(1) extra if sorting in place).

# 2406. Divide Intervals Into Minimum Number of Groups

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue), Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Put closed integer intervals into the fewest groups so that no two intervals in the same group overlap (sharing an endpoint counts as overlapping), and return that number of groups.

## Idea

The answer is the largest number of intervals that cover a single point: those all need different groups, and a greedy assignment never needs more. Count it with a sweep over sorted starts and sorted ends: for the next start, if the earliest unused end is strictly before it, that group has finished and can take this interval; otherwise a new group is opened. Ends must be strictly smaller because the intervals are closed.

## Steps

1. Sort the start points and, separately, the end points.
2. Walk the starts with a pointer `j` into the ends.
3. If `ends[j] < start`, reuse a group and move `j`; otherwise add a group.
4. Return the number of groups opened.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the two sorted arrays.

# 630. Course Schedule III

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/course-schedule-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each course has a length in days and a last day by which it must be finished. Courses are taken one at a time starting on day 1. Find the largest number of courses that can be completed.

## Idea

Two greedy facts combine:

1. **Order by deadline.** For any set of courses that can all be finished, running them in order of last day also works (swapping an out-of-order pair never makes a deadline fail). So process courses sorted by last day and only decide *which* to keep.
2. **Exchange the longest.** Add each course to the kept set. If the total time now passes its deadline, one course has to go, and the best one to drop is the longest kept course: the count goes back to what it was, and the total time is as small as possible, which leaves the most room for future courses. The remaining set still meets all deadlines, since removing a course only moves the others earlier.

A max-heap of kept durations gives the longest course in O(log n).

## Steps

1. Sort courses by last day.
2. For each `(duration, lastDay)`: push `duration` into a max-heap and add it to `time`.
3. If `time > lastDay`, pop the largest duration and subtract it from `time`.
4. The heap size is the answer.

## Complexity

- **Time:** O(n log n) for sorting and heap operations.
- **Space:** O(n) for the heap and the sorted copy.

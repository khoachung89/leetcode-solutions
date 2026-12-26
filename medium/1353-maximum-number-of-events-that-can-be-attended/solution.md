# 1353. Maximum Number of Events That Can Be Attended

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each event runs over a range of days, and you can attend it on any single day of that range, but only one event per day. Find the largest number of events you can attend.

## Idea

Go through the days in order. On a given day, among the events that have already started and have not yet ended, the best one to attend is the one that ends soonest: every other open event stays available for at least as long, so choosing the most urgent one never hurts (an exchange argument). A min-heap of end days gives that event quickly.

## Steps

1. Sort events by start day.
2. Keep a min-heap of end days of events that have started but were not attended.
3. Loop while events remain or the heap is not empty:
   - if the heap is empty, jump `day` forward to the next event's start;
   - push the end day of every event starting on or before `day`;
   - pop end days smaller than `day` (those events are over);
   - if something is left, pop it, count it, and move to `day + 1`.
4. Return the count.

## Complexity

- **Time:** O(n log n): sorting plus one push and one pop per event; the day jumps keep the loop at O(n) iterations.
- **Space:** O(n) for the heap.

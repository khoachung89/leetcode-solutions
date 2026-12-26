# 1834. Single-Threaded CPU

**Difficulty:** Medium · **Tags:** Array, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/single-threaded-cpu/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Tasks arrive at given times and each needs a given amount of processing. A single CPU, whenever it is free, starts the available task with the shortest processing time (ties broken by smaller index) and runs it to completion; if nothing is available it waits. Return the order in which tasks are run.

## Idea

Simulate the clock. Sort task indices by arrival so they can be released in order, and keep the released-but-not-run tasks in a min-heap keyed by `(processing time, index)`, which is exactly the CPU's choice rule. When the heap is empty, jump the clock straight to the next arrival instead of ticking one unit at a time.

## Steps

1. Sort the indices by arrival time; set `time = 0`, pointer `j = 0`.
2. Repeat until all tasks are run:
   - If the heap is empty and the next arrival is later than `time`, set `time` to that arrival.
   - Push every task with arrival `<= time` onto the heap as `(processing, index)`.
   - Pop the smallest, append its index, and add its processing time to `time`.
3. Return the recorded order.

Total time can exceed 32 bits (many long tasks), so use a 64-bit clock in C#.

## Complexity

- **Time:** O(n log n) for the sort and heap operations.
- **Space:** O(n).

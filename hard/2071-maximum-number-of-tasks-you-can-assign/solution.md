# 2071. Maximum Number of Tasks You Can Assign

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Binary Search, Greedy, Queue, Sorting, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-tasks-you-can-assign/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each task needs a minimum strength and each worker has a strength; a worker can do at most one task. A limited number of pills each add a fixed boost to one worker. Find the most tasks that can be done.

## Idea

If `k` tasks can be done, the cheapest way is to do the `k` easiest tasks with the `k` strongest workers, and if `k` works so does any smaller `k`. So binary search on `k` and only answer "can these `k` workers do these `k` tasks?".

For the check, take the chosen workers from weakest to strongest. Keep a deque of the tasks this worker could reach even with a pill (`task <= worker + strength`); as workers get stronger the deque only grows at the back. If the easiest task in it needs no pill, the worker takes it: an easy task is the best use of a worker who needs no help. Otherwise the worker must take a pill, and then should take the hardest task reachable, since stronger workers later can handle the easier ones. Fail when the deque is empty or pills run out.

## Steps

1. Sort tasks and workers.
2. Binary search the largest `k` in `[0, min(n, m)]` for which `can(k)` holds.
3. `can(k)`: walk the strongest `k` workers in increasing order, pushing tasks among the first `k` into the deque while `task <= w + strength`.
4. Empty deque: fail. Front `<= w`: pop front. Else spend a pill (fail if none) and pop back.
5. If every worker got a task, `k` is feasible.

## Complexity

- **Time:** O(n log n + m log m + (n + m) log min(n, m)).
- **Space:** O(n + m) for the sorted copies and the deque.

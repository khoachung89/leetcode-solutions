# 3829. Design Ride Sharing System

**Difficulty:** Medium · **Tags:** Hash Table, Design, Queue, Data Stream · [Problem on LeetCode](https://leetcode.com/problems/design-ride-sharing-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a class that records arriving riders and drivers, pairs the longest-waiting driver with the longest-waiting rider on request (or reports `[-1, -1]` when either side is empty), and lets a rider who is still waiting cancel.

## Idea

"Earliest first" on both sides means two FIFO queues. The only awkward operation is cancelling a rider from the middle of a queue. Instead of searching the queue, keep a set `waiting` of riders that are still active and just remove the rider from the set; the stale id stays in the queue and is thrown away the next time it reaches the front (lazy deletion). Cancelling a rider who was already matched or never added does nothing, because they are not in the set.

Each id is pushed and popped at most once, so the clean-up costs O(1) amortized.

## Steps

1. `addRider`: push onto the rider queue and add to `waiting`.
2. `addDriver`: push onto the driver queue.
3. `matchDriverWithRider`: pop riders from the front while they are not in `waiting`. If either queue is now empty, return `[-1, -1]`; otherwise pop both fronts, remove the rider from `waiting`, return `[driver, rider]`.
4. `cancelRider`: remove the id from `waiting`.

## Complexity

- **Time:** O(1) amortized per call.
- **Space:** O(number of calls).

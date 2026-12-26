# 2059. Minimum Operations to Convert Number

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-convert-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from a number `x = start`, one operation adds, subtracts or XORs any value of `nums` into `x`. Operations may only be applied while `x` is in `0..1000`, but the result may leave that range. Return the fewest operations that make `x` equal `goal`, or -1.

## Idea

Treat each value `0..1000` as a graph node and each operation as an edge: the question is a shortest path with unit weights, which is exactly breadth-first search. Values outside the range are dead ends (no more operations allowed), so they are never queued, but they can still be the goal, so every produced value is compared with `goal` before the range check. There are only 1001 nodes, so BFS is cheap.

## Steps

1. Mark `start` as seen and put it in the queue; `steps = 0`.
2. Process the queue level by level, incrementing `steps` for each level.
3. For each value `x` and each `num`, produce `x + num`, `x - num`, `x ^ num`. If one equals `goal`, return `steps`.
4. Queue a produced value only if it lies in `0..1000` and was not seen yet.
5. If the queue empties, return -1.

## Complexity

- **Time:** O(1001 · m) for m values in `nums`: each of the 1001 states is expanded at most once with 3m edges.
- **Space:** O(1001) for the seen array and queue.

# 3885. Design Event Manager

**Difficulty:** Medium · **Tags:** Array, Hash Table, Design, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/design-event-manager/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a small event queue. It starts with a set of events, each with a distinct id and a priority. Priorities of events still in the queue can change, and a poll removes and returns the event with the largest priority (smallest id on ties), or -1 when nothing is left.

## Idea

A max-heap ordered by `(priority desc, id asc)` answers each poll, but a heap cannot change a key in the middle. Instead of editing, push a new entry on every update and keep a map `id -> current priority` for the events still active. A popped entry is real only if its id is still active and its priority equals the one in the map; otherwise it is a stale leftover and is thrown away (lazy deletion).

## Steps

1. Put every initial event in the map and in the heap as `(-priority, id)` (a min-heap on this pair gives the right order).
2. `updatePriority`: overwrite the map entry and push `(-newPriority, id)`.
3. `pollHighest`: pop until the top entry matches the map; remove that id from the map and return it. If the heap empties, return -1.

## Complexity

- **Time:** O(log(n + u)) amortized per operation, where `u` is the number of updates; each pushed entry is popped at most once.
- **Space:** O(n + u) for the heap and the map.

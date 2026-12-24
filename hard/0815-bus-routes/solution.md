# 815. Bus Routes

**Difficulty:** Hard · **Tags:** Array, Hash Table, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/bus-routes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each bus loops forever over its own list of stops. Starting at one stop and travelling only by bus, find the fewest buses you must board to reach another stop, or -1 if it cannot be done.

## Idea

The cost is the number of buses, not the number of stops, so moving along one route is free and boarding a new route costs 1. That makes it a shortest path with unit weights on rides: a BFS where one level is "everything reachable with one more bus".

Building a graph of stops (every pair on a route connected) could cost O(sum of route lengths squared). Instead keep a map from each stop to the buses serving it. From the stops of the current level, board every bus not yet used and walk its whole route; all new stops on it form the next level. Marking a bus as used the first time it is boarded guarantees each route is scanned only once, so the BFS is linear in the input size.

If the source equals the target, no bus is needed and the answer is 0 (even if that stop appears on no route).

## Steps

1. If `source == target`, return 0.
2. Build `stop -> buses` from the routes.
3. BFS from `source`; at the start of each level increase `rides`.
4. For each stop in the level, for each unused bus at that stop: mark it used and scan its stops. If one is the target, return `rides`; otherwise enqueue unseen stops for the next level.
5. If the queue empties, return -1.

## Complexity

- **Time:** O(S), S being the total number of stops over all routes: each route is scanned once and each stop's bus list is read once.
- **Space:** O(S) for the map, the visited sets and the queue.

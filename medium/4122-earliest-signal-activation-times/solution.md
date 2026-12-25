# 4122. Earliest Signal Activation Times

**Difficulty:** Medium · **Tags:** Graph, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/earliest-signal-activation-times/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
In a directed graph with positive edge delays, node 0 switches on at time 0 and every node, when it switches on, sends one signal down each outgoing edge. Any other node switches on once signals from a given number of different in-neighbours have reached it. Report each node's switch-on time, or -1 if it never switches on.

## Idea
This is Dijkstra with a twist: a node is not settled by its first arrival but by its `requiredSignals[v]`-th arrival. Instead of storing tentative distances, put every **arrival event** `(time, node)` into one min-heap. Events leave the heap in time order, so when node `v` sees its `requiredSignals[v]`-th event, that event's time is the earliest moment the requirement is met. Delays are at least 1, so anything sent later arrives later and cannot undercut it. Each in-neighbour sends at most once and there is at most one edge per ordered pair, so counting events counts distinct neighbours.

## Steps
1. Build outgoing adjacency lists. Mark node 0 active at time 0 and push `(delay, v)` for each of its edges.
2. Pop the earliest event `(t, v)`. Ignore it if `v` is already active (node 0 included).
3. Otherwise increase `v`'s count. When the count reaches `requiredSignals[v]`, set `ans[v] = t` and push `(t + d, w)` for every edge `v -> w` to an inactive node.
4. Nodes never activated keep -1.

## Complexity
- **Time:** O((n + E) log E): each edge creates at most one event.
- **Space:** O(n + E).

# 332. Reconstruct Itinerary

**Difficulty:** Hard · **Tags:** Array, String, Depth-First Search, Graph Theory, Sorting, Heap (Priority Queue), Eulerian Circuit, Eulerian Path, Semi-Eulerian Graph · [Problem on LeetCode](https://leetcode.com/problems/reconstruct-itinerary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of flight tickets `[from, to]`, build a trip that starts at `"JFK"` and uses every ticket exactly once. If several trips are possible, return the one that is smallest in lexical order when read as a list of airports.

## Idea

Airports are vertices and tickets are directed edges; a trip that uses every edge once is an **Eulerian path**. Greedily always flying to the smallest destination is not enough: it can walk into a dead end before every ticket is used (from JFK with tickets to `KUL` and `NRT`, where only `NRT` leads back).

**Hierholzer's algorithm** repairs this. Follow edges (smallest destination first) with a stack. When the top airport has no unused tickets left, it must be the end of whatever remains of the trip, so pop it onto the route. Popped airports come out in reverse trip order; reversing the route at the end gives the answer. A dead-end branch is popped first and so lands at the *end* of the trip, after the detour that comes back.

Sorting each adjacency list in descending order lets us take the smallest destination with a cheap pop from the end.

## Steps

1. Build the adjacency lists and sort each in descending order.
2. `stack = ["JFK"]`, `route = []`.
3. While the stack is not empty: if the top airport still has a ticket, push the popped (smallest) destination; else pop the airport onto `route`.
4. Return `route` reversed.

## Complexity

- **Time:** O(E log E) for sorting; the walk itself is O(E).
- **Space:** O(E) for the graph, stack and route.

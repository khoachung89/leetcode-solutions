# 2127. Maximum Employees to Be Invited to a Meeting

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Depth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm · [Problem on LeetCode](https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each employee has one favourite colleague (never themselves) and will only come if they can sit next to that colleague at a round table. Find the largest number of employees that can be seated so that everyone at the table sits beside their favourite.

## Idea

Drawing an arrow from each employee to their favourite gives a *functional graph*: every node has exactly one outgoing edge, so each connected piece is one cycle with trees hanging into it. Two kinds of tables are possible:

- **A whole cycle of length ≥ 3.** Everyone sits next to the person they point to, around the table. Nothing else can join: each seat has only two neighbours and both are taken by cycle members. Only one such table fits, so we keep the longest cycle.
- **2-cycles (mutual favourites) with tails.** For a pair `a ↔ b`, each already sits next to their favourite, so their other sides are free. The longest chain of employees pointing into `a` can line up on `a`'s side, and likewise for `b`. Such a segment is a straight line whose two ends do not need anyone, so the segments of *all* pairs can be placed one after another around the same table.

The answer is `max(longest cycle of length ≥ 3, sum over pairs of (2 + longest chain into a + longest chain into b))`.

Longest chains come from a topological peel (Kahn's algorithm): repeatedly remove nodes with in-degree 0, passing `chain[v] = max(chain[v], chain[u] + 1)` along each edge. What is never removed are exactly the cycle nodes, each holding the length of the longest tree path entering it.

## Steps

1. Count in-degrees; push every node with in-degree 0 into a queue.
2. Pop `u`, update `chain[favorite[u]]`, decrease its in-degree and push it when it reaches 0.
3. Walk each remaining (cycle) node's cycle once, marking it visited and measuring its length `L`.
4. If `L == 2`, add `2 + chain[a] + chain[b]` to the pairs total; otherwise update the longest cycle.
5. Return the larger of the two values.

## Complexity

- **Time:** O(n), every node is peeled or walked once.
- **Space:** O(n) for in-degrees, chain lengths and the queue.

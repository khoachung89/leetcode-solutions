# 3534. Path Existence Queries in a Graph II

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Binary Search, Dynamic Programming, Greedy, Bit Manipulation, Graph Theory, Sorting · [Problem on LeetCode](https://leetcode.com/problems/path-existence-queries-in-a-graph-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Node `i` has value `nums[i]` (not sorted this time), and nodes whose values differ by at most `maxDiff` are joined by an edge. For each query `(u, v)`, return the length of the shortest path between them, or `-1` if they are not connected.

## Idea

Sort the nodes by value. On the sorted line, one edge from position `p` reaches any position whose value is within `maxDiff`, so the farthest position to the right is `reach[p]`, found for all `p` with two pointers.

To go from sorted position `a` to `b > a`, the greedy walk is optimal: always jump to `reach[cur]`, the farthest point, until `b` is within one edge. Any path from `a` to `b` has to cross every position in between, and the greedy walk is never behind it after the same number of steps (a farther position also reaches at least as far, because `reach` is non-decreasing).

Walking step by step can take O(n) per query. Binary lifting fixes that: `up[k][p]` is the position after `2^k` greedy jumps. For a query, take the largest jumps that still land strictly before `b`, counting the steps, then one more edge must reach `b`; if `reach[cur] < b`, the greedy walk is stuck at a gap and the answer is `-1`.

Equal values need no special care: equal nodes are adjacent in sorted order and within `maxDiff = 0` of each other, so they get distance 1, and a node to itself gets 0.

## Steps

1. Sort indices by value; record each node's sorted position and the sorted values.
2. Two pointers: `reach[p]` = the largest `q` with `vals[q] - vals[p] <= maxDiff`.
3. Build `up[0] = reach` and `up[k][p] = up[k-1][up[k-1][p]]` for `k` up to `log2 n`.
4. For each query: map to positions `a <= b`; if equal, 0. Otherwise, for `k` from high to low, if `up[k][cur] < b` jump and add `2^k`. Return `steps + 1` if `reach[cur] >= b`, else `-1`.

## Complexity

- **Time:** O((n + q)·log n).
- **Space:** O(n·log n) for the jump table.

# 1462. Course Schedule IV

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort · [Problem on LeetCode](https://leetcode.com/problems/course-schedule-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Courses are linked by direct prerequisite pairs `[a, b]` (take `a` before `b`) with no cycles. For each query `[u, v]`, say whether `u` is a prerequisite of `v`, directly or through a chain.

## Idea

Many queries ask about the same small graph (at most 100 courses), so precompute the full reachability table once and answer each query in O(1). Process courses in topological order (Kahn's algorithm): when we pop course `u`, all of its own prerequisites are already final. For each edge `u -> v`, `v` gains `u` and everything that was a prerequisite of `u`. When `v`'s in-degree reaches zero, its row is complete too.

Floyd-Warshall transitive closure (`reach[i][j] |= reach[i][k] && reach[k][j]`) gives the same table in O(n³) and is a fine alternative.

## Steps

1. Build adjacency lists and in-degrees from the pairs.
2. Start a queue with every course of in-degree 0.
3. Pop `u`; for each `v` after it, set `pre[v][u]` and copy every `true` of row `pre[u]` into row `pre[v]`; decrement `v`'s in-degree and enqueue it at zero.
4. Answer query `[u, v]` with `pre[v][u]`.

## Complexity

- **Time:** O(n · E + q), where each of the `E` edges copies a row of `n` entries; at most O(n³) for a dense graph.
- **Space:** O(n²) for the table.

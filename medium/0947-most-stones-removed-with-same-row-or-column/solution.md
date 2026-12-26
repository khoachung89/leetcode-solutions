# 947. Most Stones Removed with Same Row or Column

**Difficulty:** Medium · **Tags:** Hash Table, Depth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Stones sit on distinct grid points. A stone may be removed if another remaining stone shares its row or column. Return the largest number of stones that can be removed.

## Idea

Link two stones when they share a row or column. Inside one connected group, you can always remove stones in an order (for example leaves of a spanning tree first) until a single stone is left, and the last stone of a group can never go. So the answer is `stones - number of groups`.

To count groups without comparing every pair, treat each row and each column as a node and let every stone join its row with its column. Stones in one group are exactly the stones whose lines end up in one union-find set. Columns get the key `~c` (a negative number) so they never collide with row keys.

## Steps

1. Union-find over keys, created lazily; `components` counts sets.
2. For each stone `(r, c)`: add `r` and `~c` if new (each adds a component), then union them (a successful union removes one).
3. Return `len(stones) - components`.

## Complexity

- **Time:** O(n · α(n)) with path compression (path halving here).
- **Space:** O(n) for the parent map.

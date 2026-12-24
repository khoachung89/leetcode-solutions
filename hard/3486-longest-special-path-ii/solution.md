# 3486. Longest Special Path II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Tree, Depth-First Search, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/longest-special-path-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a weighted tree rooted at node 0, consider downward paths (from an ancestor to a descendant) whose node values are all distinct, except that one value may appear twice. Return the greatest total edge length of such a path and, among the longest ones, the fewest nodes.

## Idea

Think of the root-to-current-node path as an array and the special path as a window ending at the current node. For every position `p` on the path let `prev[p]` be the depth of the previous node with the same value. A window starting at depth `s` is valid when at most one position inside it has `prev[p] >= s` (that single position is the one allowed repeat). Therefore the smallest valid start is `second-largest prev + 1`. During the DFS we carry the two largest `prev` values (`m1 >= m2`) down the recursion, so they are restored automatically when we go back up. Prefix distances along the path give the window length in O(1).

## Steps

1. DFS from node 0 (iteratively, to avoid deep recursion), keeping `dist` (prefix distance per depth) and `last[value]` (deepest depth of that value on the path).
2. On entering a node at depth `d`: `prev = last[value]` or `-1`; update `(m1, m2)` with `prev`.
3. The window starts at `m2 + 1`; its length is `dist[d] - dist[m2 + 1]` and its node count `d - m2`. Update the best answer (longer, or equal and fewer nodes).
4. Set `last[value] = d`, visit the children with `(m1, m2)`, then restore `last[value]` and pop `dist`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the path, the map and the stack.

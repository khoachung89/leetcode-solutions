# 3425. Longest Special Path

**Difficulty:** Hard · **Tags:** Array, Hash Table, Tree, Depth-First Search, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/longest-special-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a weighted tree rooted at node 0, each node carries a value. Among the downward paths (ancestor to descendant) whose node values are all different, find the greatest total edge length, and among the paths of that length the fewest nodes. Return both numbers.

## Idea

During a DFS the nodes on the stack form the root path. Any downward path ending at the current node is a suffix of that root path, and the longest valid one starts just after the most recent repeated value. That is the classic "longest substring without repeating characters" sliding window, applied to the root path:

- `last[value]` = depth of the latest occurrence of that value on the current root path.
- The window for a node at depth `d` starts at `top = max(parentTop, last[value] + 1)`.
- `dist[depth]` holds the distance from the root, so the path length is `dist[d] - dist[top]` and it has `d - top + 1` nodes.

When the DFS leaves a node, `last[value]` is restored to what it was before, so siblings see the correct root path. The tree can be a chain of 5 * 10^4 nodes, so the DFS uses an explicit stack.

## Steps

1. Build the adjacency list.
2. DFS from 0 with an explicit stack; on entering a child at depth `d`: set `dist[d]`, save `last[value]`, compute the window top, set `last[value] = d`, and update the best (longer length, or same length with fewer nodes).
3. On leaving a node, restore the saved `last[value]`.
4. Return `[bestLength, bestNodes]` (initially `[0, 1]`: a single node is always special).

## Complexity

- **Time:** O(n).
- **Space:** O(n + max value).

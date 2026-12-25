# 4108. Minimum Cost to Make Red Nodes Connected

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each node of a rooted tree is red or blue. Recolouring a node costs the size of its subtree. Find the cheapest set of recolourings after which all red nodes form one connected piece (having no red node at all is also fine).

## Idea
Think about the final picture instead of the flips. The final red set `S` is either empty or a connected subtree, and the cost of reaching it is the sum of `size[u]` over every node whose final colour differs from its original one: blue nodes inside `S` and red nodes outside `S`.

A connected set in a rooted tree has a unique topmost node `t`. Two quantities per node make the search a tree DP:

- `out[u]`: cost of making the whole subtree of `u` blue = sum of `size` over the red nodes in it.
- `in[u]`: cheapest cost inside the subtree of `u` when `u` is red and the red nodes there form one piece containing `u`. Then `u` pays `size[u]` if it is blue, and each child `v` independently either joins the piece (`in[v]`) or is cut off and becomes all blue (`out[v]`):
  `in[u] = (u blue ? size[u] : 0) + sum over children of min(in[v], out[v])`.

With `t` as the topmost red node, everything outside `t`'s subtree must be blue, costing `out[root] - out[t]`. The answer is the minimum of `out[root]` (no red at all) and `in[t] + out[root] - out[t]` over every `t`.

## Steps
1. Build adjacency lists and a BFS order from node 0 with parents.
2. Compute subtree sizes in reverse BFS order.
3. Initialise `out[u] = size[u]` for red `u`, `in[u] = size[u]` for blue `u`, then fold children into parents in reverse BFS order.
4. Return `min(out[0], min over t of in[t] + out[0] - out[t])`.

## Complexity
- **Time:** O(n).
- **Space:** O(n).

Costs can reach about `n^2 / 4`, so the result needs a 64-bit integer.

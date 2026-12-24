# 1766. Tree of Coprimes

**Difficulty:** Hard · **Tags:** Array, Math, Tree, Depth-First Search, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/tree-of-coprimes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a tree rooted at node 0, each node carries a value from 1 to 50. For every node, report its closest ancestor whose value is coprime with the node's value (gcd equal to 1), or -1 if no ancestor qualifies.

## Idea

Walking up the ancestors of every node costs O(n) each, O(n²) on a path-shaped tree. But the values are tiny: only 50 possible. During a DFS, keep for every value `w` a stack of the ancestors on the current root-to-node path that hold `w`, together with their depths; the top of that stack is the deepest such ancestor. For a node with value `v`, check the tops of the stacks of the (at most 50) values coprime with `v` and take the deepest one.

## Steps

1. Build the adjacency list and precompute, for each `v` in 1..50, the list of `w` in 1..50 with `gcd(v, w) = 1`.
2. DFS from node 0 (iteratively, to avoid deep recursion). On entering node `u`:
   - look at the top of `stacks[w]` for every `w` coprime with `nums[u]`; the entry with the greatest depth is the answer for `u`;
   - push `(u, depth[u])` onto `stacks[nums[u]]` and schedule a matching pop for when `u` is left;
   - schedule the children with depth `depth[u] + 1`.
3. On leaving `u`, pop it from `stacks[nums[u]]`, so the stacks always describe the current path.

## Complexity

- **Time:** O(50 · n): each node checks at most 50 stack tops.
- **Space:** O(n) for the tree, the stacks and the DFS stack.

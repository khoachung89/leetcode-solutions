# 2096. Step-By-Step Directions From a Binary Tree Node to Another

**Difficulty:** Medium · **Tags:** String, Tree, Depth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor · [Problem on LeetCode](https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a binary tree with distinct values, describe the shortest walk from the node holding `startValue` to the node holding `destValue` as a string of moves: `L` (to the left child), `R` (to the right child) and `U` (to the parent).

## Idea

The shortest walk goes up from the start to the lowest common ancestor (LCA), then down to the destination. Write the root-to-node path of each node as an `L`/`R` string. Both strings begin with the root-to-LCA path, so their **longest common prefix is exactly the path to the LCA**. Remove it:

- whatever is left of the start's path is how many steps to climb, each one becomes `U`;
- whatever is left of the destination's path is the walk down, used as is.

Trees can be 10^5 deep, so the paths are built iteratively: one DFS records every node's parent and the move from that parent, then each path is read bottom-up and reversed.

## Steps

1. Iterative DFS from the root, storing `parent[child]` and `step[child]` (`L` or `R`).
2. Build `s` = path to `startValue` and `d` = path to `destValue` by walking up through the parents and reversing.
3. Let `c` be the length of their common prefix.
4. Return `"U" * (len(s) - c) + d[c:]`.

## Complexity

- **Time:** O(n) for the DFS and the two paths.
- **Space:** O(n) for the parent maps, the stack and the paths.

# 2641. Cousins in Binary Tree II

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/cousins-in-binary-tree-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rewrite every node of a binary tree so that its new value is the sum of its cousins' original values, where cousins are the nodes on the same depth that have a different parent. Return the modified tree.

## Idea

The cousins of a node are "everyone on its level" minus "itself and its sibling". So for a node `c` with parent `p`, the new value is `(sum of c's level) - (sum of p's children)`. Process the tree level by level: while standing on a level, the children's original values are still intact, so we can compute the next level's total and each family's sum, then overwrite the children.

## Steps

1. Set the root to 0 (it has no cousins) and start BFS with `level = [root]`.
2. Compute `nextSum`, the sum of all children of the nodes in `level`.
3. For each node in `level`, let `siblings` be the sum of its children's values; set each child to `nextSum - siblings` and add it to the next level.
4. Move to the next level and repeat until it is empty.

Every child of the current level is overwritten only after `nextSum` and its own family sum were read, so no updated value leaks into a later computation.

## Complexity

- **Time:** O(n), each node is read and written a constant number of times.
- **Space:** O(w), the width of the widest level.

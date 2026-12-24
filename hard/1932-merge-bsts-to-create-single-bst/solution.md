# 1932. Merge BSTs to Create Single BST

**Difficulty:** Hard · **Tags:** Array, Hash Table, Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/merge-bsts-to-create-single-bst/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You get many small BSTs (each with at most three nodes, all root values distinct). One merge step replaces a leaf of one tree by another tree whose root has the same value, removing that tree from the list. Decide whether some sequence of merges leaves exactly one tree that is a valid BST, and return its root, or null if that is impossible.

## Idea

- **Who is the final root?** Every tree except the final root gets attached at some leaf, so its root value is a leaf value somewhere. The final root is therefore a tree whose root value is not a leaf value of any tree. If there is none (for example two trees that point at each other), the answer is null; if there are several, at most one can be used and the others stay unmerged, which the final check catches.
- **Where does each tree go?** Since root values are distinct, a leaf with value `v` can only receive the tree rooted at `v`. And in a valid final BST every value appears once, so each tree is grafted at most once.
- **Graft and validate in one walk.** Walk the final root down with the open interval `(lo, hi)` each node must fit in (as in problem 98). When a node is a leaf whose value is still waiting in the map of roots, move that tree's children onto the leaf and drop it from the map, then keep walking into the new children. Any node outside its interval means failure; strict bounds also rule out duplicate values.
- **Everything used?** After the walk the map must be empty, otherwise some tree was never attached.

An explicit stack avoids recursion depth problems, since the merged tree can be a long chain.

The C# signature takes `TreeNode[]` here (LeetCode's is `IList<TreeNode>`), because the test harness builds an array.

## Steps

1. Map each root value to its tree; collect every leaf value in a set.
2. Pick a tree whose root value is not in the leaf set; if none, return null. Remove it from the map.
3. Push `(root, -inf, +inf)`. Pop `(node, lo, hi)`: if `node.val` is outside `(lo, hi)`, return null. If `node` is a leaf and its value is in the map, take that tree's children and remove it from the map. Push the children with narrowed intervals.
4. Return the root if the map is empty, else null.

## Complexity

- **Time:** O(n), every node is pushed once (each tree has at most 3 nodes).
- **Space:** O(n) for the map, the set and the stack.

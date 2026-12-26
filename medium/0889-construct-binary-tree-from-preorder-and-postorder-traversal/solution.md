# 889. Construct Binary Tree from Preorder and Postorder Traversal

**Difficulty:** Medium · **Tags:** Array, Hash Table, Divide and Conquer, Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the preorder and the postorder traversal of a binary tree with distinct values, rebuild a tree that has exactly these two traversals. When more than one tree fits, any of them is accepted.

## Idea

Preorder starts with the root, postorder ends with it. What is missing compared with problems 105/106 is an inorder list that would say where the left subtree stops. The trick is to look at the **second** element of the preorder: if the root has any child, that element is the root of the first subtree (call it the left one). In postorder, a subtree's root is written last, after all its nodes. So the position of that value in postorder marks the end of the left subtree, and

`leftSize = indexInPost(preorder[preLo + 1]) - postLo + 1`.

With the size known, both lists split cleanly into root, left block and right block, and the same rule applies recursively.

Why several answers? A node with a single child has the same preorder and postorder whether that child hangs left or right; the two traversals cannot tell them apart. This solution always puts a lone child on the left, which is one valid answer.

A hash map from value to postorder index makes each lookup O(1).

## Steps

1. Map each value to its index in `postorder`.
2. `build(preLo, postLo, size)`: return null for size 0; create the root `preorder[preLo]`; return it for size 1.
3. Compute `leftSize` from the postorder index of `preorder[preLo + 1]`.
4. Build the left subtree from `(preLo + 1, postLo, leftSize)` and the right from `(preLo + 1 + leftSize, postLo + leftSize, size - 1 - leftSize)`.
5. Return `build(0, 0, n)`.

## Complexity

- **Time:** O(n), each node is created once with O(1) work.
- **Space:** O(n) for the map and the recursion (O(h) stack, n in the worst case).

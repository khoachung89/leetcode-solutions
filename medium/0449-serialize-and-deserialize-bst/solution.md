# 449. Serialize and Deserialize BST

**Difficulty:** Medium · **Tags:** String, Tree, Depth-First Search, Breadth-First Search, Design, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/serialize-and-deserialize-bst/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn a binary **search** tree into a string and back, so that decoding gives the same tree. The format is free, but it should be as compact as possible.

## Idea

For a general binary tree (problem 297) we must write a marker for every missing child, because values alone do not fix the shape. A BST is different: its in-order sequence is just the sorted keys, so the **preorder** list of values is enough. The first value is the root; the later values smaller than it form the left subtree and the larger ones the right subtree, and the same rule applies recursively. No null markers are needed, which is what makes this encoding compact.

To rebuild in one pass without recursion, keep a stack of nodes that can still get a right child (their values decrease from bottom to top). For each new value `v`:

- pop every node on top whose value is smaller than `v`; the last one popped is the deepest ancestor smaller than `v`, so `v` becomes its **right** child;
- if nothing was popped, `v` is smaller than the top node and becomes its **left** child;
- push the new node.

Both directions are iterative (a stack for the preorder walk too), so very deep, chain-shaped trees are safe.

As in 297, LeetCode's JavaScript and TypeScript versions are two plain functions, Python and C# use a `Codec` class (C# keeps the lower-case method names). The tests are round trips: one codec encodes, a fresh codec decodes, and the decoded tree must equal the original. The string itself is not checked.

## Steps

1. `serialize`: iterative preorder (pop a node, write its value, push right then left); join with commas. An empty tree gives `""`.
2. `deserialize`: return null for `""`. Parse the values, make the root, push it on the stack.
3. For each next value `v`: create a node; pop while the top is smaller than `v`, remembering the last popped node; attach the new node as that node's right child, or else as the top's left child; push the new node.

## Complexity

- **Time:** O(n) for each direction (every node is pushed and popped once).
- **Space:** O(n) for the string and the stack.

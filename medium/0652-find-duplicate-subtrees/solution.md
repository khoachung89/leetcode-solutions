# 652. Find Duplicate Subtrees

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/find-duplicate-subtrees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all subtrees of a binary tree, find the shapes (structure plus values) that occur at least twice, and return one root for each such shape. The order of the returned roots does not matter.

## Idea

Two subtrees are equal exactly when their roots hold the same value, their left subtrees are equal and their right subtrees are equal. So if every subtree already has a *name* for its shape, the shape of a node is fully described by the triple `(name of left, value, name of right)`.

Process the nodes bottom-up (post-order). Keep a hash map from triple to a small integer id (the empty tree is id `0`). A new triple gets the next id. Count how often each id appears; the moment a count reaches 2, that node is the representative of a duplicated shape, so add it once.

Comparing integer triples is O(1), unlike building a serialization string for every subtree, which costs O(n) per node and O(n^2) in total on a chain. The triple also keeps structure: `1` with a left child `1` and `1` with a right child `1` get different ids.

The traversal is iterative (a root-right-left preorder, reversed) so a chain of thousands of nodes cannot overflow the call stack.

## Steps

1. Collect the nodes in an order where every node comes after its children (reverse of a root-right-left preorder).
2. For each node, look up `(id(left), val, id(right))`; assign a new id if unseen. Record the node's id.
3. Increase the count of that id; when it becomes exactly 2, append the node to the answer.
4. Return the answer.

## Complexity

- **Time:** O(n), constant work per node with hash lookups.
- **Space:** O(n) for the id maps and the traversal list.

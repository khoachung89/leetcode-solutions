# 450. Delete Node in a BST

**Difficulty:** Medium · **Tags:** Tree, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/delete-node-in-a-bst/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Remove the node with a given key from a binary search tree (if it is there) and return the root of a tree that is still a valid BST. Ideally the work is proportional to the tree's height.

## Idea

Finding the node is an ordinary BST search. Removing it depends on how many children it has:

- **no child:** just cut it off;
- **one child:** the child takes its place under the parent; every key in that subtree was already on the correct side of the parent, so the order still holds;
- **two children:** the node cannot simply disappear. Replace its key with the key that comes right after it in sorted order, the **in-order successor**: the leftmost node of its right subtree. That key is larger than everything on the left and smaller than everything else on the right, so it fits in the hole. The successor has no left child, so unlinking it is the easy one-child case.

The solution keeps a pointer to the parent and works without recursion, so a very deep tree costs no call stack.

Several trees can be valid answers (for example, the in-order **predecessor** could fill the hole instead). The tests list both the successor and the predecessor result under `accept` whenever the deleted node has two children; in every other case the result is unique.

## Steps

1. Walk down from the root to the node with `key`, tracking its parent. If it is not found, return the root unchanged.
2. If it has two children: find the leftmost node of its right subtree and that node's parent; copy its value into the target; link the successor's parent to the successor's right child.
3. Otherwise let `child` be the only child (or null). If the target is the root, return `child`; else put `child` in the parent's slot that pointed to the target.

## Complexity

- **Time:** O(h), where h is the height of the tree.
- **Space:** O(1).

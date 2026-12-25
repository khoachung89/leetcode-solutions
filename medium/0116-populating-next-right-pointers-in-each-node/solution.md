# 116. Populating Next Right Pointers in Each Node

**Difficulty:** Medium · **Tags:** Linked List, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/populating-next-right-pointers-in-each-node/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The tree is a perfect binary tree (every level is full) whose nodes also carry a `next` pointer. Point each node's `next` at the node to its right on the same level, or null for the last node of a level, and return the root.

LeetCode names the node class `Node`; in this repo it is `TreeLinkNode` (fields `val`, `left`, `right`, `next`).

## Idea

A level-order BFS with a queue works but uses O(n) memory. Better: once a level is linked through `next`, that level **is** a linked list we can walk, and it gives us everything needed to link the level below. Because the tree is perfect, every node on a non-last level has two children, so there are only two kinds of links:

- inside one parent: `node.left.next = node.right`;
- between neighbouring parents: `node.right.next = node.next.left`.

## Steps

1. `leftmost = root`.
2. While `leftmost` has a left child (there is a level below):
   - Walk `head` from `leftmost` along `next`. For each `head`, set `head.left.next = head.right`, and if `head.next` exists set `head.right.next = head.next.left`.
   - Go down: `leftmost = leftmost.left`.
3. Return `root`.

## Complexity

- **Time:** O(n), each node is visited once as a parent.
- **Space:** O(1) extra (the `next` pointers replace the BFS queue).

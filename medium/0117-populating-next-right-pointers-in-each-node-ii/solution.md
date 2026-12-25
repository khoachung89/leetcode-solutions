# 117. Populating Next Right Pointers in Each Node II

**Difficulty:** Medium · **Tags:** Linked List, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same task as problem 116, linking every node to its right neighbour on the same level through `next`, but the tree can have any shape: children may be missing anywhere.

LeetCode names the node class `Node`; in this repo it is `TreeLinkNode` (fields `val`, `left`, `right`, `next`).

## Idea

The fixed patterns of 116 (`left -> right`, `right -> next.left`) break as soon as a child is missing, because the right neighbour may sit under a parent several steps away. Instead, think of each level below as a **linked list we are appending to**. Walk the current level through its `next` pointers (already set), and append every child we meet, left then right, to the tail of the list for the next level. A dummy head makes the first append the same as all the others, and `dummy.next` is where the next level starts.

## Steps

1. `level = root`.
2. While `level` is not null:
   - Create a dummy node and set `tail = dummy`.
   - For each `node` along `level -> next -> ...`: if it has a left child, set `tail.next = left` and advance `tail`; do the same for the right child.
   - Move down: `level = dummy.next` (null when the level had no children).
3. Return `root`.

## Complexity

- **Time:** O(n), each node is visited once as a parent and appended once as a child.
- **Space:** O(1) extra, one dummy node per level at a time.

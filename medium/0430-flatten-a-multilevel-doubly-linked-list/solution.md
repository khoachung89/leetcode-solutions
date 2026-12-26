# 430. Flatten a Multilevel Doubly Linked List

**Difficulty:** Medium · **Tags:** Linked List, Depth-First Search, Doubly-Linked List · [Problem on LeetCode](https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node of a doubly linked list may also point (through `child`) to the head of another such list, which may have children of its own. Rewire the nodes in place into one doubly linked list, where a node's child list comes right after the node and before its old `next`, and every `child` pointer ends up null. Return the head.

LeetCode calls the node class `Node`; in this repo it is `MultilevelNode` (`val`, `prev`, `next`, `child`), shared from `tools/`. The tests build the input from LeetCode's serialized form and check the result's values, every `prev` pointer and that no `child` is left.

## Idea

The order wanted is a depth-first pre-order: a node, then everything under its child, then its `next`. A recursive DFS (or an explicit stack holding the pending `next` nodes) produces it directly, but needs O(depth) extra space.

An in-place walk needs no stack. Walk along `next`; when a node has a child, find the **tail** of the child's level and splice the whole level between the node and its old `next`:

- `tail.next = node.next`, and if that exists, its `prev = tail`;
- `node.next = child`, `child.prev = node`, `node.child = null`.

Then keep walking from the node: the next node is now the child's head, so any deeper child is met and spliced the same way later. Nothing is lost, because the old `next` was moved behind the spliced level, not dropped.

Each node is passed once by the main walk and at most once while searching for the tail of its own level, so the total work stays linear. The usual mistakes are forgetting the `prev` links (the list is doubly linked) and leaving `child` set.

## Steps

1. `node = head`.
2. While `node` is not null: if `node.child` exists, walk to the tail of the child's level and splice that level between `node` and `node.next` as above; then `node = node.next`.
3. Return `head`.

## Complexity

- **Time:** O(n), every node is visited a constant number of times.
- **Space:** O(1) extra.

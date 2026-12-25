# 160. Intersection of Two Linked Lists

**Difficulty:** Easy · **Tags:** Hash Table, Linked List, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/intersection-of-two-linked-lists/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two singly linked lists may merge at some node and share every node after it. Return that first shared node (shared by identity, not just by value), or null if the lists never meet. The lists must be left unchanged.

## Idea

If both lists had the same length, walking them in step would make the pointers meet at the shared node. The lengths differ by the lengths of the private parts. A pointer that walks list A and then list B covers `a + c + b` nodes before reaching the shared part a second time, where `a` and `b` are the private parts and `c` the shared tail; a pointer that walks B then A covers `b + c + a`. Same distance, so they arrive at the shared node at the same step. Without a shared node both reach null together after `lenA + lenB` steps, which ends the loop too.

## Steps

1. Start `p` at `headA` and `q` at `headB`.
2. While `p` and `q` are different nodes: move each one step; a pointer that falls off the end jumps to the head of the other list.
3. Return `p` (the shared node, or null).

## Complexity

- **Time:** O(m + n), each pointer walks at most both lists once.
- **Space:** O(1).

A hash set of the nodes of one list also works in O(m + n) time but needs O(m) memory.

## Tests

`tests.json` uses LeetCode's input form `[intersectVal, listA, listB, skipA, skipB]` (type `IntersectLists`); the harness builds the two lists so they really share nodes, and the `IntersectNode` return type checks that the returned node is that shared node.

# 2095. Delete the Middle Node of a Linked List

**Difficulty:** Medium · **Tags:** Linked List, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Remove the node at index `⌊n / 2⌋` (0-based) from a singly linked list of length `n` and return the head. For an even length that is the second of the two central nodes.

## Idea

To unlink a node we need the node *before* it. The classic slow/fast pair finds the middle in one pass: fast moves two steps for each step of slow. Starting fast two nodes ahead (`head.next.next`) shifts the meeting point one node back, so when fast runs out, slow sits exactly in front of index `⌊n / 2⌋`.

A one-node list has its only node as the middle, so the answer is an empty list.

## Steps

1. If the list has fewer than two nodes, return `null`.
2. `slow = head`, `fast = head.next.next`.
3. While `fast` and `fast.next` exist, move slow one step and fast two.
4. Set `slow.next = slow.next.next` and return `head`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

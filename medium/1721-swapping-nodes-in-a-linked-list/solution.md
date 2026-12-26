# 1721. Swapping Nodes in a Linked List

**Difficulty:** Medium · **Tags:** Linked List, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/swapping-nodes-in-a-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the head of a singly linked list and an integer `k`, exchange the values of the `k`-th node counted from the front and the `k`-th node counted from the back, then return the head.

## Idea

The front node is easy: walk `k - 1` steps. For the back node, use two pointers with a fixed gap: start a `runner` at the front node and a `back` pointer at the head, and advance both until `runner` sits on the tail. The gap stays `k - 1` nodes, so `back` ends on the `k`-th node from the end, all in one pass and without knowing the length.

Only values need to change, so swapping `val` fields is enough; no links are rewired. If both positions are the same node (the middle of an odd-length list), the swap does nothing, which is correct.

## Steps

1. Move `front` from the head `k - 1` times.
2. Set `runner = front`, `back = head`; while `runner.next` exists, advance both.
3. Swap `front.val` and `back.val`; return `head`.

## Complexity

- **Time:** O(n), one walk over the list.
- **Space:** O(1).

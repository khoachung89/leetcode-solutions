# 876. Middle of the Linked List

**Difficulty:** Easy · **Tags:** Linked List, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/middle-of-the-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the middle node of a singly linked list; when the length is even there are two middles, and the second one is wanted.

## Idea

Move two pointers from the head: `slow` one step at a time, `fast` two steps. When `fast` can no longer take a double step, `slow` has covered half the distance and sits on the middle node. With the loop condition `fast && fast.next`, an even length leaves `slow` on the second middle.

## Steps

1. `slow = fast = head`.
2. While `fast` and `fast.next` exist: `slow = slow.next`, `fast = fast.next.next`.
3. Return `slow`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

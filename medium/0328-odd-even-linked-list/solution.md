# 328. Odd Even Linked List

**Difficulty:** Medium · **Tags:** Linked List · [Problem on LeetCode](https://leetcode.com/problems/odd-even-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder a singly linked list so that the nodes at odd positions (1st, 3rd, ...) come first, followed by the nodes at even positions, each group keeping its original order. Do it in place with O(1) extra space.

## Idea

Odd and even nodes alternate, so the list is really two chains woven together. Walk both at once: the odd tail jumps to the node after the current even node, and the even tail jumps to the node after the new odd node. When the even chain runs out, hang the even chain (whose head we saved at the start) after the last odd node.

## Steps

1. If the list is empty, return it.
2. `odd = head`, `even = head.next`, `evenHead = even`.
3. While `even` and `even.next` exist: `odd.next = even.next`, `odd = odd.next`, `even.next = odd.next`, `even = even.next`.
4. `odd.next = evenHead`; return `head`.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(1), only pointers are rewired.

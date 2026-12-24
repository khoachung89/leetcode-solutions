# 206. Reverse Linked List

**Difficulty:** Easy · **Tags:** Linked List, Recursion · [Problem on LeetCode](https://leetcode.com/problems/reverse-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reverse a singly linked list in place and return its new head.

## Idea

Split the list into two parts: a reversed part (headed by `prev`) and the untouched rest (starting at `cur`). Moving one node from the rest to the front of the reversed part is a single pointer change, `cur.next = prev`, as long as we saved `cur.next` first. Repeat until the rest is empty; `prev` is then the new head.

## Steps

1. `prev = null`, `cur = head`.
2. While `cur` exists: save `nxt = cur.next`, set `cur.next = prev`, then `prev = cur`, `cur = nxt`.
3. Return `prev`.

A recursive version (reverse the tail, then hook the current node after it) is equally short but uses O(n) stack.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

# 21. Merge Two Sorted Lists

**Difficulty:** Easy · **Tags:** Linked List, Recursion · [Problem on LeetCode](https://leetcode.com/problems/merge-two-sorted-lists/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Combine two linked lists that are each sorted in non-decreasing order into one sorted list, reusing the existing nodes, and return its head.

## Idea

This is the merge step of merge sort. The smallest remaining value is always at the front of one of the two lists, so repeatedly take the smaller front node and append it to the result. Once one list runs out, the other is already sorted and can be attached in one step. A dummy head avoids special-casing the first node.

(A recursive version also works: the smaller head's `next` is the merge of the rest. It uses O(m + n) stack space, so the loop is preferred.)

## Steps

1. Create a `dummy` node and a `tail` pointer at it.
2. While both lists are non-empty, link the node with the smaller value (the first list on ties) after `tail`, advance that list, and advance `tail`.
3. Link `tail.next` to whichever list still has nodes (or `null`).
4. Return `dummy.next`.

## Complexity

- **Time:** O(m + n).
- **Space:** O(1); nodes are relinked, not copied.

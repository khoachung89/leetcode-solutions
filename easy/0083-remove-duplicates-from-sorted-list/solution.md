# 83. Remove Duplicates from Sorted List

**Difficulty:** Easy · **Tags:** Linked List · [Problem on LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sorted linked list is given. Keep one node of each value and drop the extra copies, returning the list, which stays sorted.

## Idea

In a sorted list all copies of a value are adjacent. Walk the list with one pointer `node`: if the next node has the same value, it is a copy, so bypass it with `node.next = node.next.next`. Stay on `node` afterwards, because the new next node might be another copy. Only move forward when the next value is different.

The first node of each run is always kept, so the head never changes and no dummy node is needed.

## Steps

1. `node = head`.
2. While `node` and `node.next` exist:
   - If `node.next.val == node.val`, set `node.next = node.next.next`.
   - Otherwise move `node = node.next`.
3. Return `head`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

# 203. Remove Linked List Elements

**Difficulty:** Easy · **Tags:** Linked List, Recursion · [Problem on LeetCode](https://leetcode.com/problems/remove-linked-list-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete every node of a linked list that holds a given value and return the head of what remains (possibly an empty list).

## Idea

To remove a node we must change the `next` of the node before it, so we walk with a pointer to the node *before* the one being checked. The head has no node before it; a dummy node placed in front of the head gives it one, so the head (or a run of matching nodes at the start) needs no special handling.

## Steps

1. Create `dummy` with `dummy.next = head`; set `prev = dummy`.
2. While `prev.next` exists:
   - if its value matches, skip it: `prev.next = prev.next.next` (do not advance, the new next may also match);
   - otherwise advance `prev`.
3. Return `dummy.next`.

## Complexity

- **Time:** O(n), each node is looked at once.
- **Space:** O(1).

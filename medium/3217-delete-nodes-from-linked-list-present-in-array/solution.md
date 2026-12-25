# 3217. Delete Nodes From Linked List Present in Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Linked List · [Problem on LeetCode](https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Remove from a linked list every node whose value appears in a given array, and return the head of what remains.

## Idea
Put the array's values in a hash set so each node is tested in O(1). A dummy node placed before the head turns "the head may be deleted" into the ordinary case of unlinking `prev.next`. When the next node is deleted, stay on `prev`, because the new next node must be tested too.

## Steps
1. Build a set from `nums`.
2. `prev = dummy`, with `dummy.next = head`.
3. While `prev.next` exists: if its value is in the set, set `prev.next = prev.next.next`; otherwise move `prev` forward.
4. Return `dummy.next`.

## Complexity
- **Time:** O(n + m), m the array length and n the list length.
- **Space:** O(m) for the set.

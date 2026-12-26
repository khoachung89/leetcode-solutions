# 707. Design Linked List

**Difficulty:** Medium · **Tags:** Linked List, Design · [Problem on LeetCode](https://leetcode.com/problems/design-linked-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build your own linked list class with index-based operations: read the value at an index, insert at the front, at the back or before a given index, and delete at an index. Out-of-range requests return `-1` (for reads) or do nothing.

## Idea

Two small tools remove almost every special case:

- A **sentinel** (dummy) node that sits before index 0. Every real position then has a predecessor, so inserting or deleting at the front is the same code as anywhere else.
- A **size** counter, so range checks are O(1) and `addAtTail` is just `addAtIndex(size, val)`.

Every operation then reduces to "walk to the node just before `index`, then relink one pointer".

## Steps

1. Keep `dummy` and `size = 0`.
2. `before(index)`: start at `dummy` and step `index` times.
3. `get(index)`: if `0 <= index < size`, return `before(index).next.val`, else `-1`.
4. `addAtIndex(index, val)`: if `0 <= index <= size`, set `prev = before(index)`, link a new node between `prev` and `prev.next`, increase `size`.
5. `addAtHead` and `addAtTail` call `addAtIndex(0, val)` and `addAtIndex(size, val)`.
6. `deleteAtIndex(index)`: if `0 <= index < size`, set `prev.next = prev.next.next` and decrease `size`.

## Complexity

- **Time:** O(index) for each operation (O(n) for `addAtTail`; a tail pointer or a doubly linked list could make the ends O(1)).
- **Space:** O(n) for the nodes.

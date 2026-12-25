# 147. Insertion Sort List

**Difficulty:** Medium · **Tags:** Linked List, Sorting · [Problem on LeetCode](https://leetcode.com/problems/insertion-sort-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Sort a singly linked list in ascending order using insertion sort, and return the new head.

## Idea

Insertion sort keeps a sorted prefix and inserts the next element into it. On a linked list inserting is cheap (relink two pointers, no shifting), but finding the spot means scanning from the front, since we cannot walk backwards. Two details keep the code simple and fast:

- A **dummy head** in front of the list, so inserting before the current first node is the same as inserting anywhere else.
- A pointer `last` to the end of the sorted prefix. If the next node is not smaller than `last`, it is already in place and we only move `last` forward. This makes already sorted input O(n).

Scanning while `prev.next.val <= cur.val` puts `cur` after equal values, so the sort is stable.

## Steps

1. Create `dummy -> head` and set `last = head`.
2. While `last.next` exists, let `cur = last.next`:
   - if `cur.val >= last.val`, set `last = cur` and continue;
   - otherwise unlink it (`last.next = cur.next`), scan `prev` from `dummy` while `prev.next.val <= cur.val`, and insert `cur` after `prev`.
3. Return `dummy.next`.

## Complexity

- **Time:** O(n²) in the worst case (reverse-sorted input), O(n) when the list is already sorted.
- **Space:** O(1), nodes are relinked in place.

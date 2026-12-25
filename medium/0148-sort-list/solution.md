# 148. Sort List

**Difficulty:** Medium · **Tags:** Linked List, Two Pointers, Divide and Conquer, Sorting, Merge Sort · [Problem on LeetCode](https://leetcode.com/problems/sort-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Sort a linked list in ascending order and return its head, ideally in O(n log n) time and with constant extra memory.

## Idea

Merge sort suits linked lists: merging two sorted lists only relinks nodes (no extra array, see problem 21), and we never need random access. The usual top-down version finds the middle with slow/fast pointers and recurses, which costs O(log n) stack. To reach O(1) extra space, run it **bottom-up**: first merge neighbouring runs of length 1 into sorted runs of 2, then runs of 2 into runs of 4, and so on until one run covers the list. Each pass walks the list once, cutting off two runs of the current size (`split`) and appending their merge after a `tail` pointer.

## Steps

1. Count the nodes `n`; put a dummy node before the head.
2. For `size = 1, 2, 4, ...` while `size < n`:
   - `tail = dummy`, `cur = dummy.next`.
   - While `cur` exists: `left = cur`; `right = split(left, size)`; `cur = split(right, size)`; `tail = merge(left, right, tail)`.
3. Return `dummy.next`.

`split(head, size)` walks `size - 1` steps, cuts the list there and returns what follows. `merge` takes from the left run on ties, which keeps the sort stable.

## Complexity

- **Time:** O(n log n): log n passes, each O(n).
- **Space:** O(1) extra, no recursion and no arrays.

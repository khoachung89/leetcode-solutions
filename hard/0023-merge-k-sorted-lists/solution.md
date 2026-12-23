# 23. Merge k Sorted Lists

**Difficulty:** Hard · **Tags:** Linked List, Divide and Conquer, Heap (Priority Queue), Merge Sort, Tournament Sort · [Problem on LeetCode](https://leetcode.com/problems/merge-k-sorted-lists/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You get an array of `k` linked lists, each sorted ascending (some may be empty). Combine all of their nodes into a single ascending list and return its head.

## Idea

Merging the lists one after another into a growing result is slow: the result is re-walked every time, costing O(k · N) for N total nodes.

Merge them like the levels of merge sort instead. In the first round merge lists 0+1, 2+3, 4+5, ...; in the next round merge the results 0+2, 4+6, ...; and so on. Each round touches every node once and halves the number of lists, so there are only log k rounds. The two-list merge is the same as in problem 21.

A min-heap holding the current head of every list is the other classic answer with the same O(N log k) bound: repeatedly pop the smallest node and push its successor. The pairwise approach is used here because it needs no heap, which JavaScript and TypeScript lack.

## Steps

1. If there are no lists, return `null`.
2. For `step = 1, 2, 4, ...` while `step < k`:
   - For `i = 0, 2·step, 4·step, ...` with `i + step < k`: `lists[i] = merge(lists[i], lists[i + step])`.
3. Return `lists[0]`.

`merge(a, b)` walks both lists with a dummy head, always taking the smaller node, then attaches the leftover tail.

## Complexity

- **Time:** O(N log k) for N nodes in total across k lists.
- **Space:** O(1) extra besides a copy of the k list heads; nodes are relinked, not copied.

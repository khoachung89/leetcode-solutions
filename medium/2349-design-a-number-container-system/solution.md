# 2349. Design a Number Container System

**Difficulty:** Medium · **Tags:** Hash Table, Design, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/design-a-number-container-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a store of slots addressed by index. `change(index, number)` writes `number` into a slot (overwriting what was there), and `find(number)` returns the smallest index whose slot currently holds `number`, or -1.

## Idea

Keep the truth in a hash map `index -> number`. For queries, keep one **min-heap of indexes per number**. When a slot is overwritten we do not dig its index out of the old number's heap; we just push it onto the new number's heap and let the old entry go stale. A stale entry is easy to recognise: the map says that index now holds a different number. `find` pops stale entries off the top until the top is genuine (**lazy deletion**). Each pushed entry is popped at most once, so the cleanup is cheap overall.

## Steps

1. `change(index, number)`: set `at[index] = number` and push `index` onto the heap of `number`.
2. `find(number)`: if `number` has no heap, return -1. While the heap's top index `i` has `at[i] != number`, pop it. Return the top, or -1 if the heap emptied.

Writing the same number to the same index twice just leaves a duplicate entry; it is genuine and harmless.

## Complexity

- **Time:** O(log c) amortised per call, where c is the number of `change` calls so far (each entry is pushed once and popped at most once).
- **Space:** O(c).

# 3645. Maximum Total from Optimal Activation Order

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-total-from-optimal-activation-order/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each item has a value and a limit; an item can be switched on only while fewer than `limit` items are on, and reaching `x` active items kills every item with limit at most `x`. Find the largest total value collectable.

## Idea

Items with the same limit `L` behave as a group: at most `L` of them can ever be collected, because once `L` items are active all items with limit `L` die (and before that, each needs fewer than `L` active). Groups do not hurt each other if we handle them in increasing limit order: items left active by a smaller group die as soon as the active count reaches their limit, so they never block a group with a larger limit. So the answer is, for every limit `L`, the sum of the `L` largest values with that limit.

## Steps

1. Group the values by their limit.
2. For each group with limit `L`, sort its values in decreasing order and add the first `L` of them.
3. Return the total.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).

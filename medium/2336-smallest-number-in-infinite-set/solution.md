# 2336. Smallest Number in Infinite Set

**Difficulty:** Medium · **Tags:** Hash Table, Design, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/smallest-number-in-infinite-set/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a set that starts out holding every positive integer. `popSmallest` removes and returns its smallest member, and `addBack(num)` puts `num` back if it is not already there.

## Idea

The set always looks like "a few scattered numbers below some threshold `next`, plus every number from `next` upward". The infinite tail needs only the counter `next`. The scattered numbers are exactly the ones that were popped and later added back; every one of them is smaller than `next`, so whenever any exist, the smallest of them is the answer. Keep them in a **min-heap**, with a hash set beside it to refuse duplicates.

## Steps

1. `popSmallest()`: if the heap is non-empty, pop its minimum (and drop it from the set); otherwise return `next` and increase it.
2. `addBack(num)`: if `num >= next` it is already in the tail, and if it is in the hash set it is already in the heap; in both cases do nothing. Otherwise push it onto the heap and record it in the set.

## Complexity

- **Time:** O(log m) per call, where m is the number of added-back numbers held in the heap.
- **Space:** O(m).

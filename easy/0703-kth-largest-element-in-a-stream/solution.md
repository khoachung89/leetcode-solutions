# 703. Kth Largest Element in a Stream

**Difficulty:** Easy · **Tags:** Tree, Design, Binary Search Tree, Heap (Priority Queue), Binary Tree, Data Stream · [Problem on LeetCode](https://leetcode.com/problems/kth-largest-element-in-a-stream/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a class that starts from a list of numbers and a fixed `k`, accepts new numbers one at a time, and after each one reports the k-th largest number seen so far.

## Idea

Only the k largest values can ever matter: anything below them is not the answer now and never will be, since new values can only push the threshold up. Keep exactly those k values in a min-heap. Its top, the smallest of the k, is the k-th largest overall.

## Steps

1. In the constructor, store `k` and feed every initial number through `add`.
2. In `add(val)`: if the heap has fewer than `k` items, push `val`.
3. Otherwise, if `val` beats the heap's top, replace the top with `val` (sift down). Smaller values are ignored.
4. Return the heap's top.

## Complexity

- **Time:** O(log k) per `add`, O(n log k) for the constructor.
- **Space:** O(k) for the heap.

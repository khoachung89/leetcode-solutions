# 2616. Minimize the Maximum Difference of Pairs

**Difficulty:** Medium · **Tags:** Array, Binary Search, Dynamic Programming, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose `p` disjoint pairs of indices so that the largest absolute difference inside a pair is as small as possible, and return that smallest possible maximum.

## Idea

If we can form `p` pairs whose gaps are all at most `d`, we can also do it for any larger `d`, so the answer can be found by binary search on `d`. To test a fixed `d`, sort the array: an optimal pairing only ever uses neighbours in sorted order, and walking left to right while pairing `a[i-1], a[i]` as soon as their gap is at most `d` gives the most pairs (taking a pair early never hurts, because the element skipped could only have paired to its right).

## Steps

1. Sort `nums`.
2. Binary search `d` in `[0, max - min]`.
3. For a candidate `d`, scan `i = 1..n-1`: if `a[i] - a[i-1] <= d`, count a pair and jump `i += 2`; otherwise `i += 1`.
4. If the count reaches `p`, `d` is feasible: move the upper bound down; otherwise move the lower bound up.
5. Return the smallest feasible `d` (with `p = 0` that is 0).

## Complexity

- **Time:** O(n log n + n log V), where V is the value range.
- **Space:** O(n) for the sorted copy.

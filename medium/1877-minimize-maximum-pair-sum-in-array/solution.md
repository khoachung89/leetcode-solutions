# 1877. Minimize Maximum Pair Sum in Array

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split an even-length array into pairs, every element used once, so that the largest pair sum is as small as possible. Return that smallest possible largest sum.

## Idea

The largest element has to be paired with something, and giving it the smallest element is never worse: if the largest `L` were paired with some `x` and the smallest `s` with some `y`, swapping partners to `(L, s)` and `(x, y)` gives sums that are both at most `L + x`. Removing that pair leaves the same problem on a smaller array, so the greedy repeats: after sorting, pair the two ends and move inwards. The answer is the maximum of those pair sums.

## Steps

1. Sort a copy of the array.
2. Walk two pointers from both ends towards the middle, pairing `a[i]` with `a[j]`.
3. Track and return the largest `a[i] + a[j]`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place is allowed).

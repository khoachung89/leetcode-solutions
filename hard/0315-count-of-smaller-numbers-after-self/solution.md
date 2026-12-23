# 315. Count of Smaller Numbers After Self

**Difficulty:** Hard · **Tags:** Array, Binary Search, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Ordered Set, Treap · [Problem on LeetCode](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every position in an integer array, report how many elements further to the right are strictly smaller than the element at that position.

## Idea

Checking every pair is O(n²). Walk the array from right to left instead: when we stand at `i`, exactly the elements to its right have been seen. If the seen values live in a structure that can answer "how many seen values are below `x`?" and accept "one more `x`" quickly, each position costs O(log n). A Fenwick tree indexed by value does both, provided values are first mapped to compact ranks `1..m` (coordinate compression), since they can be negative and spread out. Asking for ranks up to `rank(x) - 1` excludes equal values, which keeps the count strict.

## Steps

1. Sort the distinct values and give each a rank from 1 to `m`.
2. Fenwick tree `tree` of size `m + 1`, all zeros.
3. For `i` from `n - 1` down to 0: `result[i] = prefix count up to rank(nums[i]) - 1`, then add 1 at `rank(nums[i])`.
4. Return `result`.

A merge sort that counts how many right-half elements jump ahead of each left-half element is an equally good O(n log n) alternative.

## Complexity

- **Time:** O(n log n) for the sort and the n Fenwick operations.
- **Space:** O(n) for the ranks, the tree and the result.

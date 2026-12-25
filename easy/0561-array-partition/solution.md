# 561. Array Partition

**Difficulty:** Easy · **Tags:** Array, Greedy, Sorting, Counting Sort · [Problem on LeetCode](https://leetcode.com/problems/array-partition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split an array of `2n` integers into `n` pairs so that the sum of the smaller element of each pair is as large as possible, and return that sum.

## Idea

The smallest element of the whole array is the minimum of whatever pair it joins, so it always counts. Its partner never counts, so we lose least by pairing it with the second smallest element. Repeating this argument on what remains shows that, after sorting, pairing neighbours is optimal, and the counted values are those at even indices.

## Steps

1. Sort a copy of the array.
2. Add up the elements at indices 0, 2, 4, ...
3. Return the sum.

## Complexity

- **Time:** O(n log n) for the sort (a counting sort over the small value range would make it O(n + range)).
- **Space:** O(n) for the sorted copy.

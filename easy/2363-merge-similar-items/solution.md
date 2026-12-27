# 2363. Merge Similar Items

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/merge-similar-items/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two lists of `[value, weight]` items are given, each list with distinct values. Combine them so that every value appears once with the total of its weights, and return the result sorted by value.

## Idea

Values are small (at most 1000), so an array indexed by value works as both the hash map that adds weights together and the sort: walking the array from 1 to 1000 visits the values in increasing order. Every weight is positive, so a non-zero slot means the value occurred. For large value ranges, use a hash map and sort its keys instead (O(k log k)).

## Steps

1. `weight = [0] * 1001`.
2. For every item of both lists, add its weight to `weight[value]`.
3. Output `[v, weight[v]]` for each `v` from 1 to 1000 whose weight is positive.

## Complexity

- **Time:** O(n + m + V) with V = 1000.
- **Space:** O(V).

# 2248. Intersection of Multiple Arrays

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/intersection-of-multiple-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given several arrays of distinct positive integers, list in increasing order the values that appear in every one of them.

## Idea

Because no array repeats a value, a value is in all arrays exactly when it is counted as many times as there are arrays. The values are small (at most 1000), so a counting array both counts and, read from left to right, hands back the answer already sorted.

## Steps

1. Make a counter array of size 1001.
2. For every value of every array, increment its counter.
3. Walk the counters from small to large and collect each value whose counter equals the number of arrays.

## Complexity

- **Time:** O(N + V), where N is the total number of values and V = 1001.
- **Space:** O(V) for the counters.

# 1365. How Many Numbers Are Smaller Than the Current Number

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting, Counting Sort · [Problem on LeetCode](https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every element, report how many elements of the array are strictly smaller than it.

## Idea

Comparing every pair costs O(n^2). Values are limited to 0..100, so count how often each value appears and take prefix sums: the number of elements smaller than `v` is the total count of the values `0..v-1`. Storing the count of `x` at index `x + 1` makes the prefix sum at index `v` exactly that total.

## Steps

1. `count[x + 1] += 1` for each element `x` (array of size 102).
2. Turn `count` into prefix sums: `count[v] += count[v - 1]`.
3. The answer for `x` is `count[x]`.

## Complexity

- **Time:** O(n + V) with V = 101 possible values.
- **Space:** O(V) besides the output.

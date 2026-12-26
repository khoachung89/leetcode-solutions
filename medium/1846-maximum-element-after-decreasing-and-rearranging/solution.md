# 1846. Maximum Element After Decreasing and Rearranging

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may reorder the array and lower any values. The result must start with 1 and neighbours may differ by at most 1. Return the largest value the final array can contain.

## Idea

Putting the values in ascending order is never worse: the best final array is non-decreasing, rising by 0 or 1 at each step, and smaller values are the ones that limit the early steps. Walking the sorted values, each element becomes `min(value, previous + 1)`: we climb by one whenever the value is big enough, and otherwise we must lower nothing below what the value already is. Starting from 0 makes the first element 1.

## Steps

1. Sort the array.
2. Set `cur = 0`.
3. For each value `x`, set `cur = min(x, cur + 1)`.
4. Return `cur`.

## Complexity

- **Time:** O(n log n) for the sort (a counting sort capped at `n` would make it O(n)).
- **Space:** O(n) for the sorted copy.

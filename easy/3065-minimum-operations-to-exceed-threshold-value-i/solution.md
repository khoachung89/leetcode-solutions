# 3065. Minimum Operations to Exceed Threshold Value I

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/)

## What is asked

Repeatedly removing the smallest element, how many removals are needed until every remaining element is at least `k`?

## Idea

Removing the smallest each time removes the values in increasing order, so exactly the values below `k` get removed and nothing else. The answer is simply how many values are below `k`.

## Steps

1. Count the elements smaller than `k`.

## Complexity

- **Time:** O(n)
- **Space:** O(1)

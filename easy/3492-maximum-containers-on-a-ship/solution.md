# 3492. Maximum Containers on a Ship

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/maximum-containers-on-a-ship/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A square deck of `n × n` cells holds at most one container per cell, every container weighs `w`, and the total load may not exceed `maxWeight`. How many containers can be loaded?

## Idea

Two independent caps apply: the number of cells, `n²`, and the number of containers the weight budget allows, `floor(maxWeight / w)`. The answer is the smaller of the two.

## Steps

1. Compute `n * n` and `maxWeight / w` (integer division).
2. Return the minimum.

## Complexity

- **Time:** O(1).
- **Space:** O(1).

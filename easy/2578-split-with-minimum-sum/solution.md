# 2578. Split With Minimum Sum

**Difficulty:** Easy · **Tags:** Math, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/split-with-minimum-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Distribute all digits of a positive integer between two new non-negative integers (any order, leading zeros allowed) so that the two numbers add up to as little as possible, and return that sum.

## Idea
A digit's weight depends on its position, so the smallest digits should take the most significant places. With two numbers we have two places at every significance level, and we want the two numbers to be as short as possible (equal lengths, differing by at most one). Sort the digits ascending and hand them out alternately: the two smallest become the leading digits of the two numbers, the next two become the second digits, and so on.

## Steps
1. Sort the digits of `num` in ascending order.
2. Append digits at even positions to `a` and digits at odd positions to `b` (`a = a * 10 + d`).
3. Return `a + b`.

## Complexity
- **Time:** O(d log d) with d ≤ 10 digits, effectively constant.
- **Space:** O(d).

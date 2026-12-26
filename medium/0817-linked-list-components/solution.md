# 817. Linked List Components

**Difficulty:** Medium · **Tags:** Array, Hash Table, Linked List · [Problem on LeetCode](https://leetcode.com/problems/linked-list-components/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A linked list holds distinct values, and we get a subset of those values. Count the maximal groups of the subset whose values sit next to each other in the list.

## Idea

Mark each list node as "wanted" (its value is in the subset) or not. The groups are exactly the maximal runs of consecutive wanted nodes, so counting groups means counting runs. Every run has exactly one last node: a wanted node whose successor is either missing or not wanted. Count those.

A hash set gives the O(1) membership test.

## Steps

1. Put the subset into a set `wanted`.
2. Walk the list. For each node, if its value is wanted and the next node is null or not wanted, add 1.
3. Return the count.

## Complexity

- **Time:** O(n + m) for a list of n nodes and a subset of m values.
- **Space:** O(m) for the set.

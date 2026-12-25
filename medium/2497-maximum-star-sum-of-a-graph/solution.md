# 2497. Maximum Star Sum of a Graph

**Difficulty:** Medium · **Tags:** Array, Greedy, Graph Theory, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-star-sum-of-a-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A star is a centre node plus some of its neighbours. With at most `k` neighbours allowed, find the largest possible sum of node values over all stars.

## Idea

Fix the centre. Each neighbour is an independent choice, so take only the neighbours with positive value, and among them the `k` largest. Negative or zero neighbours never help; a star with no neighbours at all is allowed, so the centre alone is always a candidate.

## Steps

1. For each node, collect the values of its neighbours that are positive.
2. For each centre, sort that list in descending order and add its first `k` items to the centre's value.
3. Return the maximum over all centres.

## Complexity

- **Time:** O(n + m log m) in total for the sorts (a size-`k` heap gives O(m log k)).
- **Space:** O(n + m).

# 2492. Minimum Score of a Path Between Two Cities

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/minimum-score-of-a-path-between-two-cities/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A path's score is the shortest road on it, and a path may repeat cities and roads. Find the smallest score any path from city 1 to city n can have (the two are guaranteed to be connected).

## Idea

Because roads may be reused, a path from 1 to n can detour to any road of their connected component and come back. So every road in that component can be put on the path, and the answer is simply the shortest road in the component of city 1.

## Steps

1. Union the endpoints of every road with a disjoint-set structure (path halving).
2. Find the root of city 1.
3. Return the minimum distance over roads whose endpoint lies in that root's set.

## Complexity

- **Time:** O((n + m) α(n)), almost linear in cities plus roads.
- **Space:** O(n) for the parent array.

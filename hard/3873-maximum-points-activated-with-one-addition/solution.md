# 3873. Maximum Points Activated with One Addition

**Difficulty:** Hard · **Tags:** Array, Hash Table, Union-Find · [Problem on LeetCode](https://leetcode.com/problems/maximum-points-activated-with-one-addition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Activation spreads between points that share an x or a y coordinate, as far as it can go. You place one new point on an empty integer position and activate it first. What is the largest number of points (the new one included) that can end up active?

## Idea
Activation spreading is just connectivity: the points split into components, and activating any point of a component activates all of it. Model it with union-find where every distinct x value (a column) and every distinct y value (a row) is a node, and each point joins its column node with its row node. A component's size is the number of points whose column lies in it.

The new point `(x, y)` touches exactly two things: the component of column `x` and the component of row `y` (a brand-new x or y touches nothing). So the best possible result is the two largest components plus the new point. That is always reachable: take `x` from the largest component and `y` from the second; no existing point sits at `(x, y)`, because such a point would have merged the two components. With a single component, pick a fresh `y` and get its size plus one.

## Steps
1. Map each distinct x and y to a union-find node; union them for every point.
2. Count points per root (via each point's column).
3. Return the sum of the two largest counts (or the only one) plus 1.

## Complexity
- **Time:** O(n * α(n)) for the unions, plus O(c log c) to pick the two largest of the `c` components (a linear scan would also do).
- **Space:** O(n).

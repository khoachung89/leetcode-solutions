# 3528. Unit Conversion I

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/unit-conversion-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `n` unit types and `n - 1` conversion rules, each saying that one unit of a source type equals some factor of a target type. Starting from type 0, every type can be reached in exactly one way. For each type `i`, return how many units of type `i` equal one unit of type 0, modulo 10^9 + 7.

## Idea

The rules form a tree rooted at type 0 with edges pointing away from the root. If one unit of type 0 equals `a` units of `u`, and one `u` equals `f` units of `v`, then one unit of type 0 equals `a·f` units of `v`. So the answer for a node is the product of the factors on its path from the root, which a single BFS (or DFS) computes top-down.

## Steps

1. Build the adjacency list `source -> (target, factor)`.
2. Set `ans[0] = 1` and BFS from 0; for each edge `u -> v` with factor `f`, set `ans[v] = ans[u]·f mod 10^9 + 7`.
3. Return `ans`.

The product of two values below 10^9 + 7 overflows 32 bits and also loses precision as a JavaScript number, so C# multiplies in `long` and JS/TS use `BigInt` for that step.

## Complexity

- **Time:** O(n).
- **Space:** O(n).

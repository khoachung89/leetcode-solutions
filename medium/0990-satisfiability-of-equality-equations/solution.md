# 990. Satisfiability of Equality Equations

**Difficulty:** Medium · **Tags:** Array, String, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/satisfiability-of-equality-equations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each equation says two single-letter variables are equal (`a==b`) or different (`a!=b`). Decide whether integer values can be assigned to the variables so that every equation holds.

## Idea

Equality is transitive, so the `==` equations split the 26 letters into groups that must all share one value. Inequalities never force anything except that their two letters lie in different groups; giving each group its own distinct value then satisfies all of them. So the system is satisfiable exactly when no `!=` connects two letters of the same group.

The order of equations matters for a one-pass check (an `!=` may appear before the `==` chain that contradicts it), so process all `==` first, then all `!=`.

## Steps

1. Make a union-find over the 26 letters.
2. For every `==` equation, union its two letters.
3. For every `!=` equation, if both letters have the same root, return false.
4. Return true.

## Complexity

- **Time:** O(n · α(26)), effectively O(n) for n equations.
- **Space:** O(1): a fixed array of 26 parents.

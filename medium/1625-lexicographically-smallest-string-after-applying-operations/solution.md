# 1625. Lexicographically Smallest String After Applying Operations

**Difficulty:** Medium · **Tags:** String, Depth-First Search, Breadth-First Search, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of digits of even length can be changed, any number of times and in any order, by two moves: add `a` to every digit at an odd index (wrapping 9 back to 0), or rotate the string to the right by `b` places. Return the smallest string, in dictionary order, that can be reached.

## Idea

The number of reachable strings is small. Adding `a` ten times returns a digit to where it started, so each of the "odd" and "even" digit groups can only be shifted by one of 10 amounts. Rotations by `b` only reach `n / gcd(n, b)` different offsets. Altogether there are at most `n · 100` reachable strings (n ≤ 100), so we can explore them all as nodes of a graph whose edges are the two moves, and keep the smallest.

(A faster solution enumerates the rotation offset and the two add counts directly, but the search is simple and safe.)

## Steps

1. Start a BFS from `s` with a `seen` set.
2. For each string popped, update the best answer, then build its two neighbours: the one with `a` added to odd positions and the one rotated right by `b`.
3. Enqueue each neighbour not seen yet.
4. When the queue empties, return the smallest string found.

## Complexity

- **Time:** O(n² · 100) in the worst case: up to `100n` states, each costing O(n) to build and hash.
- **Space:** O(n² · 100) for the set of seen strings.

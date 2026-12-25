# 2550. Count Collisions of Monkeys on a Polygon

**Difficulty:** Medium · **Tags:** Math, Recursion · [Problem on LeetCode](https://leetcode.com/problems/count-collisions-of-monkeys-on-a-polygon/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A monkey sits on each vertex of a regular `n`-gon, and all of them step at the same time to one of their two neighbouring vertices. Count, modulo `10^9 + 7`, the ways of moving in which at least one collision happens (two monkeys on one vertex or crossing on one edge).

## Idea

There are `2^n` ways in total. Count the opposite instead: when does nobody collide? If one monkey goes clockwise and its clockwise neighbour goes counter-clockwise, they cross on the edge; if a monkey goes clockwise and its neighbour also goes clockwise, they never meet. Following the ring, a collision-free move must have everyone going the same way, so only 2 moves are safe. The answer is `2^n - 2`, computed with fast modular exponentiation (`n` can be about `10^9`). Subtract 2 and add the modulus back so the result never goes negative.

## Steps

1. Compute `p = 2^n mod (10^9 + 7)` by repeated squaring.
2. Return `(p - 2 + mod) % mod`.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).

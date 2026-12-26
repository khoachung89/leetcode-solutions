# 365. Water and Jug Problem

**Difficulty:** Medium · **Tags:** Math, Depth-First Search, Breadth-First Search, Bézout's Lemma, Euclidean Algorithm, Greatest Common Divisor, Extended Euclidean Algorithm · [Problem on LeetCode](https://leetcode.com/problems/water-and-jug-problem/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two jugs of capacities `x` and `y` can be filled, emptied, or poured into each other. Decide whether some sequence of these moves leaves exactly `target` litres in the two jugs together.

## Idea

A search over states `(a, b)` works but can visit up to `x · y` states. Look at the total instead: every move changes the total by `0`, `±x` or `±y`. So any reachable total is of the form `p·x + q·y` for integers `p`, `q`, which by Bézout's lemma means it is a multiple of `g = gcd(x, y)`. The converse also holds: every multiple of `g` between `0` and `x + y` can actually be reached (pour back and forth, always filling one jug and emptying the other when needed).

So the answer is: `target <= x + y` and `target % g == 0`.

## Steps

1. If `target > x + y`, the jugs cannot hold it: return false.
2. Compute `g = gcd(x, y)` with the Euclidean algorithm.
3. Return whether `target` is divisible by `g` (this also makes `target = 0` true).

## Complexity

- **Time:** O(log(min(x, y))) for the gcd.
- **Space:** O(1).

# 2344. Minimum Deletions to Make Array Divisible

**Difficulty:** Hard · **Tags:** Array, Math, Sorting, Heap (Priority Queue), Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete as few elements of `nums` as possible so that its smallest remaining element divides every number of `numsDivide`. Return that count, or `-1` if it cannot be done.

## Idea

A number divides every element of `numsDivide` exactly when it divides their greatest common divisor `g`. So the whole second array collapses to one number.

Deleting elements only matters for which value ends up smallest: to make `x` the minimum we must delete every element smaller than `x` and nothing else. The cheapest choice is therefore the smallest value of `nums` that divides `g`, and the answer is how many elements are strictly smaller than it. Copies of that value stay, so duplicates need no care. If no element divides `g`, return `-1`.

No sorting is needed: one pass finds the value, a second counts.

## Steps

1. Compute `g`, the GCD of all of `numsDivide`.
2. Find the smallest `x` in `nums` with `g % x == 0`; if none, return `-1`.
3. Return the number of elements of `nums` less than `x`.

## Complexity

- **Time:** O(m · log V + n): the GCD over `numsDivide` plus two passes over `nums`.
- **Space:** O(1).

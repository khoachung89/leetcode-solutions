# 4117. Minimum Range After Sum Operations

**Difficulty:** Medium · **Tags:** none listed · [Problem on LeetCode](https://leetcode.com/problems/minimum-range-after-sum-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Three positive integers may repeatedly have one of them replaced by the sum of the other two. Find the smallest possible difference between the largest and smallest of the three.

## Idea
Values can grow without bound, so searching states is not an option; look for an invariant instead. Sort the numbers as `x <= y <= z`.

- After any operation, the replaced number equals the sum of the other two, so (all values being positive) it is the largest, and the range is `max(other two) + min(other two) - min(other two) = max(other two)`.
- The first operation therefore gives range `y` (replace `z`, keeping `x, y`) or `z` (replace `x` or `y`). The best is `y`.
- From a state `(p, q, p + q)` with `p <= q`: replacing `p + q` changes nothing, and replacing `p` or `q` gives a state whose range is `p + q >= q`. So the range never drops below what the first move achieved.

The answer is the better of doing nothing and one good move: `min(z - x, y)`.

## Steps
1. Sort the three values into `x <= y <= z`.
2. Return `min(z - x, y)`.

## Complexity
- **Time:** O(1).
- **Space:** O(1).

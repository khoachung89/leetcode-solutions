# 2731. Movement of Robots

**Difficulty:** Medium · **Tags:** Array, Brainteaser, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/movement-of-robots/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Robots on a number line each move one unit per second left or right; when two meet they both reverse. After `d` seconds, return the sum of the distances between every pair of robots, modulo 10^9 + 7.

## Idea

When two identical robots bounce, the picture is exactly the same as if they had walked through each other and swapped names. Since we only care about the set of final positions (pairwise distances do not depend on which robot is which), each robot simply ends at `x + d` or `x - d`.

Once the positions are sorted, the element at index `i` lies to the right of the `i` earlier ones, so it adds `i * p[i] - (p[0] + ... + p[i-1])` to the total. A running prefix sum gives all pairs in one pass.

## Steps

1. Compute each final position: `x + d` for `'R'`, `x - d` for `'L'`.
2. Sort the positions.
3. Walk them with a prefix sum; add `i * p[i] - prefix` to the answer (mod 10^9 + 7), then add `p[i]` to the prefix.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the positions.

Positions can reach 3 * 10^9 in absolute value, so use 64-bit integers (BigInt in JavaScript for the products).

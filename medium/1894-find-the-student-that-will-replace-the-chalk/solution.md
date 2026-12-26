# 1894. Find the Student that Will Replace the Chalk

**Difficulty:** Medium · **Tags:** Array, Binary Search, Simulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Students take turns in a fixed circular order, each using a known amount of chalk from a shared supply of `k` pieces. Return the index of the first student whose turn comes when the remaining chalk is less than they need.

## Idea

Simulating turn by turn can take up to `k` (a billion) steps. But a full round always consumes the same total `S`, so whole rounds do not change who runs out: only `k mod S` matters. After reducing `k`, the answer is inside one round, found by a single scan (or a binary search on prefix sums).

## Steps

1. Compute `S`, the sum of the array (use 64 bits; it can pass 2^31).
2. Replace `k` with `k mod S`.
3. Walk the students: if `k < chalk[i]`, return `i`; otherwise subtract `chalk[i]` from `k`.

## Complexity

- **Time:** O(n), two passes over the array.
- **Space:** O(1).

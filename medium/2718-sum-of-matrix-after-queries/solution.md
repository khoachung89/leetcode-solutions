# 2718. Sum of Matrix After Queries

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/sum-of-matrix-after-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
An `n x n` matrix starts at zero. Each query overwrites a whole row or a whole column with a value. Return the sum of the matrix after all queries.

## Idea
A cell's final value comes from the last query that touched it. Process the queries backwards: then the first time we meet a row (or column), that write is final for every cell of it that no later column (or row) has already claimed. Later lines are exactly those we have already seen in the backward walk. So a row write adds `val × (n − columns already seen)`, and a repeated row is ignored because a later write already won.

## Steps
1. Keep sets of rows and columns already seen; `total = 0`.
2. Walk the queries from last to first.
3. For a row query on an unseen row: mark it, add `val * (n - seen columns)`. Columns are symmetric.
4. Return `total` (64-bit).

## Complexity
- **Time:** O(q).
- **Space:** O(min(q, n)).

# 2091. Removing Minimum and Maximum From Array

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/removing-minimum-and-maximum-from-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Elements may only be deleted from either end of an array of distinct numbers. Find the fewest deletions that remove both the smallest and the largest value.

## Idea

Only the two positions matter. Call the smaller index `i` and the larger `j`. There are just three sensible plans:

- delete from the front until both are gone: `j + 1` deletions;
- delete from the back until both are gone: `n - i` deletions;
- take `i` from the front and `j` from the back: `(i + 1) + (n - j)` deletions.

Any other plan deletes more than one of these, so the answer is the minimum of the three.

## Steps

1. Find the indices of the minimum and the maximum; let `i <= j` be them in order.
2. Return `min(j + 1, n - i, i + 1 + n - j)`.

## Complexity

- **Time:** O(n) to find the two indices.
- **Space:** O(1).

# 3462. Maximum Sum With at Most K Elements

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-with-at-most-k-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick at most `k` cells of a non-negative matrix, with at most `limits[i]` from row `i`, to maximise their sum.

## Idea

Within one row, only the `limits[i]` largest values can ever be worth taking: any other pick could be swapped for a larger unused value of the same row. Pool those candidates from every row; the row limits are then automatically respected, and the best choice is simply the `k` largest values of the pool.

## Steps

1. For each row, sort descending and keep the first `limits[i]` values.
2. Sort the pool descending.
3. Sum its first `k` values (fewer if the pool is smaller).

## Complexity

- **Time:** O(n · m log m + P log P), where `P` is the pool size.
- **Space:** O(P).

The sum can exceed 32 bits, so C# returns `long`.

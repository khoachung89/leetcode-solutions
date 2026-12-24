# 1074. Number of Submatrices That Sum to Target

**Difficulty:** Hard · **Tags:** Array, Hash Table, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the non-empty rectangular submatrices of an integer matrix whose elements add up to a given target. Rectangles at different positions count separately even if they hold the same values.

## Idea

A rectangle is fixed by four borders. Trying all of them with a 2D prefix sum takes O(R² C²), too slow for 100 x 100.

Fix only the top and bottom rows instead. Inside that band each column contributes one number, the sum of its cells between the two rows, and a rectangle within the band is just a contiguous run of columns. So the band reduces to the 1D question "how many subarrays sum to `target`?" (problem 560), which prefix sums and a hash map answer in O(C): a run ending at column `c` sums to `target` exactly when an earlier prefix equals `prefix(c) - target`.

The column sums for the band `top..bottom` are those for `top..bottom-1` plus row `bottom`, so they update in O(C) as the bottom row moves down. Values may be negative, which rules out a sliding window but not prefix sums.

## Steps

1. For each `top` row, start a column-sum array of zeros.
2. For each `bottom` from `top` down: add row `bottom` into the column sums.
3. Walk the column sums with a running prefix and a map `{0: 1}` of prefix counts; for each prefix add `map[prefix - target]` to the answer, then record the prefix.
4. Return the total count.

## Complexity

- **Time:** O(R² * C). Iterating over the smaller dimension in the outer loops gives O(min(R, C)² * max(R, C)).
- **Space:** O(C) for the column sums and the map.

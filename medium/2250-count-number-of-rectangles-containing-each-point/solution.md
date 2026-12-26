# 2250. Count Number of Rectangles Containing Each Point

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Binary Indexed Tree, Sorting · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every rectangle has its lower-left corner at the origin and is given by its length and height. For each query point, count the rectangles that contain it, edges included.

## Idea

A rectangle `(l, h)` contains `(x, y)` exactly when `x <= l` and `y <= h`: a two-dimensional dominance count. The two dimensions are very unbalanced, though: lengths go up to 10^9 but heights only up to 100. So group the rectangles by height and sort the lengths inside each group. For a point, only the groups with height `>= y` qualify (at most 100 of them), and inside each group a binary search counts the lengths `>= x`.

## Steps

1. Make 101 buckets; put each rectangle's length into the bucket of its height.
2. Sort every bucket.
3. For each point `(x, y)`, sum over heights `h = y..100` the number of lengths in bucket `h` that are `>= x` (bucket size minus the lower-bound index of `x`).
4. Return the sums.

## Complexity

- **Time:** O(R log R + P * H * log R), with R rectangles, P points and H = 100 heights.
- **Space:** O(R) for the buckets.

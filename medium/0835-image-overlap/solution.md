# 835. Image Overlap

**Difficulty:** Medium · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/image-overlap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two square 0/1 images of the same size are given. Slide the first one by any whole number of rows and columns (no rotation; cells pushed outside are lost) and count the positions where both images have a 1. Return the largest such count over all shifts.

## Idea

Trying every shift and comparing whole grids costs O(n^4) cell checks no matter how many ones there are. Look at it from the ones instead: a 1 at `(r1, c1)` in the first image lands on a 1 at `(r2, c2)` in the second exactly for the shift `(r2 - r1, c2 - c1)`. So every pair of ones casts one vote for one shift, and the overlap of a shift is its number of votes. The answer is the largest vote count (0 if either image has no ones).

## Steps

1. List the cells holding 1 in each image.
2. For every pair (one from each list), compute the shift `(dr, dc)` and encode it as `(dr + n) * 2n + (dc + n)`.
3. Count votes in an array of size `(2n)^2` and track the maximum.
4. Return the maximum.

## Complexity

- **Time:** O(A * B) where A and B are the numbers of ones, at most O(n^4) but small when the images are sparse.
- **Space:** O(n^2) for the lists and the vote array.

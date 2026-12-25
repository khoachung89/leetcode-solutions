# 2971. Find Polygon With the Largest Perimeter

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Prefix Sum, Polygons · [Problem on LeetCode](https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick at least three of the given lengths so that they form a polygon (the longest side is shorter than the sum of the others) and the perimeter is as large as possible. Return that perimeter, or -1 if no polygon exists.

## Idea

Sort the lengths. Suppose `nums[i]` is the longest side we use. Adding any shorter side only helps: it increases both the perimeter and the "other sides" sum. So the best polygon with `nums[i]` as its longest side takes all of `nums[0..i]`, and it is valid exactly when `prefix(i) = nums[0] + ... + nums[i-1] > nums[i]` (with `i >= 2`).

Scan `i` upward; the last valid `i` gives the largest perimeter, because a larger `i` includes everything a smaller one does.

## Steps

1. Sort `nums` ascending.
2. Keep a running sum `prefix` of the values before `i`.
3. For each `i >= 2`, if `prefix > nums[i]`, record `prefix + nums[i]`.
4. Return the last recorded value, or -1.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(1) extra besides the sort (the JS/TS/C# versions copy the input). The sum needs 64 bits.

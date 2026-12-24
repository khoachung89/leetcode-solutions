# 2736. Maximum Sum Queries

**Difficulty:** Hard · **Tags:** Array, Binary Search, Stack, Binary Indexed Tree, Segment Tree, Sorting, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays of equal length describe points `(nums1[j], nums2[j])`. Each query `(x, y)` asks for the largest `nums1[j] + nums2[j]` over points with `nums1[j] >= x` and `nums2[j] >= y`, or `-1` if there is none.

## Idea

Answer the queries offline. Sort points by `nums1` descending and queries by `x` descending; then, for each query, the points allowed by the `x` condition are exactly a prefix of the sorted points, and that prefix only grows. What remains is a structure that answers "best sum among inserted points with `nums2 >= y`".

When a new point `(a, b)` arrives, its `a` is no larger than any point already inserted. Any stored point with sum `<= a + b` therefore has `nums2 <= b` too, so the new point dominates it and it can be dropped. After that, if the top of the stack already has `nums2 >= b` (and a larger sum), the new point is useless. Otherwise it is pushed. The stack ends up with `nums2` increasing and sums decreasing from bottom to top, so for a query the first entry with `nums2 >= y` (binary search) carries the largest sum.

## Steps

1. Sort points by `nums1` descending, and query indexes by `x` descending.
2. For each query, push every not-yet-added point with `nums1 >= x`: pop entries whose sum is `<= a + b`, then push `(b, a + b)` if the stack is empty or its top has `nums2 < b`.
3. Binary-search the first entry with `nums2 >= y`; its sum is the answer, or `-1` if there is none.

## Complexity

- **Time:** O((n + q) log(n + q)) for the sorts and binary searches; each point is pushed and popped at most once.
- **Space:** O(n + q).

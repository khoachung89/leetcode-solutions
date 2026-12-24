# 4013. Count Subarrays With Even Odd Ratio II

**Difficulty:** Hard · **Tags:** Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Merge Sort, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the subarrays that contain at least one odd number and in which (number of even elements) / (number of odd elements) is at most `a / b`, compared exactly.

## Idea

Clear the fractions: with `x` evens and `y > 0` odds, `x / y <= a / b` is the same as `b · x - a · y <= 0`. That expression is a sum over the subarray if every even element weighs `+b` and every odd one weighs `-a`. A subarray with no odd element has a positive sum `b · x`, so the "at least one odd" condition is already implied by "sum <= 0".

With prefix sums `P` of these weights, subarray `(i, j]` is valid exactly when `P[j] <= P[i]`. So the task becomes: count the pairs `i < j` with `P[i] >= P[j]`, a classic inversion-style count. Walking `j` left to right, a Fenwick tree over the ranks of the prefix values tells how many earlier prefixes are strictly smaller; all the others qualify.

With up to 10^5 elements the O(n^2) scan of all subarrays is too slow, and the count itself can exceed 2^31, so it is returned as a 64-bit integer. Prefix sums reach about 10^14 in absolute value, also 64-bit.

## Steps

1. Build the prefix sums `P[0..n]` with weight `+b` for even and `-a` for odd elements.
2. Compress the distinct prefix values to ranks.
3. For each `P[j]` in order: add (number inserted so far) minus (inserted values below `P[j]`) to the answer, then insert `P[j]`.
4. Return the total.

## Complexity

- **Time:** O(n log n) for sorting and the Fenwick tree operations.
- **Space:** O(n).

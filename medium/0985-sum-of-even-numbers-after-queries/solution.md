# 985. Sum of Even Numbers After Queries

**Difficulty:** Medium · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/sum-of-even-numbers-after-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each query `[val, index]` adds `val` to one element of the array. After every query, report the sum of the array's even values.

## Idea

Recomputing the even sum after each query costs O(n) per query. But a query changes only one element, so only that element's contribution to the sum can change. Keep the current even sum: before the update, subtract the old value if it was even; after the update, add the new value if it is even. Each query becomes O(1).

Negative values are fine as long as the parity test is `x % 2 == 0`: in JavaScript, TypeScript and C# a negative odd number gives `-1`, not `1`, so testing `% 2 == 1` for odd would be wrong, but testing for zero is safe in every language.

## Steps

1. Copy the array and compute the initial sum of its even values.
2. For each query: remove the old value from the sum if even, apply the addition, add the new value if even, record the sum.
3. Return the recorded sums.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n) for the copy plus the output.

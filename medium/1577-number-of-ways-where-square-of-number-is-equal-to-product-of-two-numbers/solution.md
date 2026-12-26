# 1577. Number of Ways Where Square of Number Is Equal to Product of Two Numbers

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index triples where the square of one element of one array equals the product of two elements at different indexes `j < k` of the other array, in both directions (square from the first array, pair from the second, and the reverse).

## Idea

The two directions are the same problem with the arrays swapped, so write one counting routine and call it twice. For a square `t = x²`, we need pairs from the other array with product `t`. Group the other array by value: for each distinct value `a` that divides `t`, the partner is `b = t / a`.

- If `b == a`, any two of the `c_a` copies form a pair: `c_a (c_a - 1) / 2`.
- If `b > a` and `b` occurs, every copy of `a` pairs with every copy of `b`: `c_a · c_b`. Requiring `b > a` counts each unordered value pair once.

## Steps

1. `count(squares, factors)`: build the frequency map of `factors`.
2. For each `x` in `squares`, set `t = x * x` (use 64-bit integers) and sum the pair counts above over the distinct values `a` of the map.
3. Return `count(nums1, nums2) + count(nums2, nums1)`.

## Complexity

- **Time:** O(n · m), each square scans the distinct values of the other array.
- **Space:** O(n + m) for the maps.

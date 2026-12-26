# 1726. Tuple with Same Product

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/tuple-with-same-product/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct positive integers, count the ordered 4-tuples `(a, b, c, d)` of four different elements with `a * b == c * d`.

## Idea

A valid tuple is just two different unordered pairs `{a, b}` and `{c, d}` with the same product. Because all values are distinct, two pairs with equal product can never share an element (if `x * y == x * z` then `y == z`). Each such pair of pairs yields 8 ordered tuples: choose which pair goes first (2), then order inside each pair (2 * 2). So count, for every product, how many pairs reach it; `k` pairs give `k * (k - 1) / 2` pairs of pairs.

## Steps

1. Loop over all index pairs `i < j` and compute `p = nums[i] * nums[j]`.
2. Before recording `p`, add `8 * seen[p]` to the answer: the new pair matches each earlier pair with that product.
3. Increment `seen[p]`.
4. Return the total.

Adding incrementally is the same as summing `8 * C(k, 2)` per product at the end.

## Complexity

- **Time:** O(n^2) for all pairs, O(1) average map work each.
- **Space:** O(n^2) in the worst case for the product map.

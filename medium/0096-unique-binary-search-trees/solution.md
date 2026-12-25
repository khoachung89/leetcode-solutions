# 96. Unique Binary Search Trees

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Tree, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/unique-binary-search-trees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many structurally different binary search trees can hold the values `1` to `n`, each value used once. Only the number is needed, not the trees (problem 95 builds them).

## Idea

The count depends only on how many values there are, not on which ones: `count[k]` is the same for `1..k` as for any `k` consecutive values. If the root is the `(j+1)`-th smallest of `k` values, the left subtree holds `j` values and the right subtree `k - 1 - j`, and the two can be chosen independently. So

`count[k] = sum over j = 0..k-1 of count[j] · count[k-1-j]`, with `count[0] = 1` (the empty tree).

These are the Catalan numbers, which also have the closed form `C(2n, n) / (n + 1)`.

## Steps

1. `count[0] = 1`.
2. For `k = 1..n`, add `count[j] * count[k-1-j]` for every `j` in `0..k-1`.
3. Return `count[n]`.

For `n = 19`, the largest allowed input, the answer is 1,767,263,190, which still fits in a 32-bit signed integer. The C# version adds in `long` anyway so that no partial sum can overflow.

## Complexity

- **Time:** O(n²).
- **Space:** O(n).

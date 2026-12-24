# 1569. Number of Ways to Reorder Array to Get Same BST

**Difficulty:** Hard · **Tags:** Array, Math, Divide and Conquer, Dynamic Programming, Tree, Union-Find, Binary Search Tree, Memoization, Combinatorics, Binary Tree, Fermat's Little Theorem · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Inserting a permutation into an empty BST one value at a time gives some tree. Count the other orderings of the same values that give exactly the same tree, modulo 1e9 + 7.

## Idea

The first value must stay first: it is the root. After it, the values smaller than the root build the left subtree and the larger ones build the right subtree, and the two groups never affect each other. Only the relative order **inside** each group matters. So if the left group has `L` values and the right group `R`, any interleaving of a valid left order with a valid right order works:

`ways(arr) = C(L + R, L) · ways(left) · ways(right)`

where `left` and `right` keep their original relative order. The answer counts the original ordering too, so subtract 1. Binomials up to `n = 1000` come from Pascal's triangle, which avoids modular inverses.

## Steps

1. Build `C(a, b) mod p` for `a <= n` with Pascal's rule.
2. Recursively, for a list of length at most 2 return 1.
3. Otherwise split by the first element into `left` (smaller) and `right` (larger), preserving order.
4. Return `C(len - 1, |left|) · ways(left) · ways(right) mod p`.
5. Answer `ways(nums) - 1` (mod p).

## Complexity

- **Time:** O(n²): Pascal's triangle, and the splits cost O(n) per level with up to n levels on a skewed tree.
- **Space:** O(n²) for the triangle.

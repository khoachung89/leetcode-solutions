# 823. Binary Trees With Factors

**Difficulty:** Medium · **Tags:** Array, Hash Table, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/binary-trees-with-factors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct integers greater than 1, count the binary trees whose node values all come from the array (each value usable any number of times) and in which every non-leaf node equals the product of its two children. Return the count modulo 10^9 + 7.

## Idea

A tree is fixed by its root value and the trees hanging below it. If the root is `v` and has children, they are some ordered pair `(a, b)` with `a * b = v`, both in the array, and each child is itself the root of any valid tree. So

`trees(v) = 1 + sum over a in arr with v % a == 0 and v / a in arr of trees(a) * trees(v / a)`

where the 1 is the single-node tree. Ordered pairs are counted separately because left and right are different positions (`(2, 3)` and `(3, 2)` give two trees).

Both children of `v` are smaller than `v` (all values exceed 1), so after sorting the array every `trees(a)` needed is already known when `v` is processed. A hash map from value to count answers "is `v / a` in the array" in O(1).

Keep everything modulo 10^9 + 7. A product of two residues can reach about 10^18: fine in Python and in C# `long`, but JavaScript numbers lose precision past 2^53, so the JS/TS versions multiply in two 16-bit halves.

## Steps

1. Sort the array.
2. For each value `v` in increasing order, start with `total = 1`; for every smaller `a` dividing `v` with `v / a` in the map, add `trees(a) * trees(v / a)`.
3. Store `trees(v) = total mod M` and add it to the answer.
4. Return the answer mod M.

## Complexity

- **Time:** O(n^2): each value tries every smaller value as a left child.
- **Space:** O(n) for the map.

# 3755. Find Maximum Balanced XOR Subarray Length

**Difficulty:** Medium · **Tags:** Array, Hash Table, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-maximum-balanced-xor-subarray-length/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the longest subarray whose elements XOR to 0 and which holds as many even numbers as odd numbers; return 0 if none exists.

## Idea

Both conditions are about differences of prefix values. Let `X[i]` be the XOR of the first `i` elements and `B[i]` the number of evens minus the number of odds among them. The subarray `(i, j]` XORs to 0 exactly when `X[i] = X[j]`, and it is balanced exactly when `B[i] = B[j]`.

So the subarray is good when the pair `(X, B)` is the same at both ends. For the longest one, remember the first index where each pair appears; at every `j` the best start for that pair is its first occurrence.

## Steps

1. Store `(0, 0) -> 0` in a map of first occurrences.
2. Scan the array, updating `X` by XOR and `B` by +1 for an even value or -1 for an odd one.
3. If `(X, B)` was seen at index `i`, update the answer with `j - i`; otherwise record `j` for it.
4. Return the best length.

## Complexity

- **Time:** O(n)
- **Space:** O(n) for the map

# 525. Contiguous Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/contiguous-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a binary array, find the length of the longest contiguous piece that holds as many 0s as 1s.

## Idea

Replace every 0 with -1. A piece is balanced exactly when its sum is 0, which means the running sum is the same at both of its ends. For the longest piece ending at `i`, pair `i` with the **earliest** position where the running sum had the same value. Start with sum 0 at position 0 so that pieces starting at the beginning count.

## Steps

1. `first = {0: 0}`, `bal = 0`, `best = 0`.
2. For `i = 1..n`: add +1 for a 1 and -1 for a 0.
3. If `bal` was seen at position `j`, update `best = max(best, i - j)`; otherwise record `first[bal] = i`.
4. Return `best`.

The sums stay in `[-n, n]`, so the code uses an array of size `2n + 1` instead of a hash map.

## Complexity

- **Time:** O(n).
- **Space:** O(n).

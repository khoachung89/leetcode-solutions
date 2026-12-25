# 2501. Longest Square Streak in an Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/longest-square-streak-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a subsequence that, once sorted, has every element equal to the square of the one before it, with at least two elements. Return the longest such length, or `-1` if no pair `x, x^2` exists.

## Idea

Order in the original array does not matter (we may sort the chosen elements), so only the set of values counts. A streak starting at `x` is forced: `x, x^2, x^4, ...` for as long as each value is present. Since values are at most `10^5`, a chain grows past the limit after at most five squarings, so following every chain from every value is cheap.

## Steps

1. Put all values in a hash set (duplicates do not help a streak).
2. For each value `x`, square repeatedly while the current value is in the set, counting the steps.
3. Track the longest count; return it if it is at least 2, else `-1`.

Use 64-bit integers for the square (C#), since `10^5 * 10^5` overflows 32 bits.

## Complexity

- **Time:** O(n · log log M) where `M = 10^5`; each chain has at most about 5 links.
- **Space:** O(n) for the set.

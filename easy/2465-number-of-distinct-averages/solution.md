# 2465. Number of Distinct Averages

**Difficulty:** Easy · **Tags:** Array, Hash Table, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/number-of-distinct-averages/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly remove the smallest and the largest remaining number and record their average; count how many different averages appear.

## Idea

After sorting, the rounds pair `a[0]` with `a[n-1]`, `a[1]` with `a[n-2]`, and so on, so two pointers walking inward reproduce the process without any removal.

An average is the pair's sum divided by 2, so two averages are equal exactly when the sums are equal. Storing integer sums in a set avoids floating point entirely.

## Steps

1. Sort the array.
2. Move `i` from the left and `j` from the right while `i < j`, adding `a[i] + a[j]` to a set.
3. Return the size of the set.

## Complexity

- **Time:** O(n log n) for the sort; the scan is O(n).
- **Space:** O(n) for the sorted copy and the set.

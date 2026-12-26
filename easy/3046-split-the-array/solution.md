# 3046. Split the Array

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/split-the-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an even-length array can be cut into two equal halves so that neither half contains a repeated value.

## Idea

A half can hold each value at most once, and there are only two halves, so a value that appears three or more times can never be placed. If every value appears at most twice, put one copy of each doubled value in each half and spread the single values to even out the sizes; the halves are always balanced because the total length is even and the doubled values already split evenly.

## Steps

1. Count how often each value occurs.
2. Return true exactly when no count exceeds 2.

## Complexity

- **Time:** O(n)
- **Space:** O(n) for the counts

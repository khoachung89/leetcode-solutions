# 2600. K Items With the Maximum Sum

**Difficulty:** Easy · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/k-items-with-the-maximum-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A bag holds some items marked 1, some marked 0 and some marked -1. Pick exactly `k` items so that the sum of their marks is as large as possible, and return that sum.

## Idea

Take the best items first: ones, then zeros, then minus ones only when forced. That gives three cases: if `k` fits within the ones the answer is `k`; if it fits within ones plus zeros the answer is the number of ones; otherwise every extra item beyond ones and zeros subtracts one.

## Steps

1. If `k <= numOnes`, return `k`.
2. If `k <= numOnes + numZeros`, return `numOnes`.
3. Return `numOnes - (k - numOnes - numZeros)`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).

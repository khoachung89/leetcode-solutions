# 3727. Maximum Alternating Sum of Squares

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-alternating-sum-of-squares/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder the array freely so that `a0^2 - a1^2 + a2^2 - ...` is as large as possible and return that value.

## Idea

Only the squares matter, and the order fixes ceil(n/2) plus signs and floor(n/2) minus signs. To maximise, give the plus signs to the largest squares and the minus signs to the smallest ones: an exchange argument shows that swapping a larger square into a minus slot never helps.

## Steps

1. Square every element and sort.
2. Subtract the smallest `n // 2` squares and add the rest.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the squares.

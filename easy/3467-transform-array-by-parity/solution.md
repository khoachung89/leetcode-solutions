# 3467. Transform Array by Parity

**Difficulty:** Easy · **Tags:** Array, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/transform-array-by-parity/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Replace every even number by 0 and every odd number by 1, then return the array sorted.

## Idea

The sorted result is just some zeros followed by some ones, so we only need to count the even numbers.

## Steps

1. Count the even values, `e`.
2. Return `e` zeros followed by `n - e` ones.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output.

# 1276. Number of Burgers with No Waste of Ingredients

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/number-of-burgers-with-no-waste-of-ingredients/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A jumbo burger takes 4 tomato slices and 1 cheese slice; a small burger takes 2 tomato slices and 1 cheese slice. Given the numbers of tomato and cheese slices, return `[jumbo, small]` counts that use every slice exactly, or an empty list if no such counts exist.

## Idea

Two unknowns, two equations:

- tomato: `4j + 2s = T`
- cheese: `j + s = C`

Subtract twice the second from the first: `2j = T - 2C`, so `j = (T - 2C) / 2` and `s = C - j`. The pair is unique when it exists. It is a real answer only if it consists of non-negative integers: `T - 2C` must be even and `>= 0` (so `j >= 0`), and `s = C - j >= 0` (equivalently `T <= 4C`).

No search is needed; trying every `j` would also work but is pointless.

## Steps

1. `diff = T - 2C`. If `diff < 0` or `diff` is odd, return `[]`.
2. `j = diff / 2`, `s = C - j`. If `s < 0`, return `[]`.
3. Return `[j, s]`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).

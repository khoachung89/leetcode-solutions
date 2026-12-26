# 1954. Minimum Garden Perimeter to Collect Enough Apples

**Difficulty:** Medium · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every integer point `(i, j)` of the plane has a tree with `|i| + |j|` apples. Find the smallest perimeter of an axis-aligned square plot centered at the origin (corners on integer points) that contains at least the requested number of apples.

## Idea

A square with half side `k` has side `2k` and perimeter `8k`. Count its apples in closed form. Inside the square, `i` and `j` each range over `-k..k`. For a fixed row, the values `|i|` sum to `2 * (1 + 2 + ... + k) = k(k + 1)`, and there are `2k + 1` rows, so the `|i|` parts add up to `(2k + 1) * k(k + 1)`. By symmetry the `|j|` parts give the same, so the total is `2k(k + 1)(2k + 1)`.

This grows like `4k^3` and is increasing, so binary search the smallest `k` with `2k(k + 1)(2k + 1) >= neededApples`. Since `neededApples <= 10^15`, `k <= 10^5` is a safe upper bound.

## Steps

1. Binary search `k` in `[1, 100000]` for the first value whose apple count reaches `neededApples`.
2. Return `8k`.

## Complexity

- **Time:** O(log 10^5), about 17 steps.
- **Space:** O(1).

# 1551. Minimum Operations to Make Array Equal

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array holds the first `n` odd numbers `1, 3, 5, ...`. One operation moves one unit from one element to another. Return the fewest operations that make all elements equal.

## Idea

An operation keeps the total, so every element must end at the mean, which is `n`. Each operation can raise one small element by one, so the answer is the total amount the elements below `n` are missing: `(n - 1) + (n - 3) + ...` over the lower half. That sum is `n^2 / 4` rounded down (for even `n` it is `1 + 3 + ... + (n - 1) = (n/2)^2`; for odd `n` it is `2 + 4 + ... + (n - 1) = (n^2 - 1) / 4`).

## Steps

1. Return `floor(n * n / 4)`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).

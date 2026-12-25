# 3649. Number of Perfect Pairs

**Difficulty:** Medium · **Tags:** Array, Math, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/number-of-perfect-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count pairs of positions whose values `a`, `b` satisfy two conditions comparing `|a-b|` and `|a+b|` against `|a|` and `|b|`.

## Idea

Only absolute values matter: `{|a-b|, |a+b|}` equals `{|x-y|, x+y}` with `x = |a|`, `y = |b|`. With `x <= y`, the condition on the maximum always holds (`x + y >= y`), and the condition on the minimum becomes `y - x <= x`, i.e. `y <= 2x`. So count pairs of absolute values where the larger is at most twice the smaller. After sorting, for each element as the larger one, the valid smaller partners form a contiguous window, found with a second pointer that only moves right.

## Steps

1. Replace each number by its absolute value and sort.
2. For each `right`, move `left` forward while `2 * a[left] < a[right]`.
3. Add `right - left` to the answer (use 64-bit).

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the sorted copy.

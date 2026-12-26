# 611. Valid Triangle Number

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/valid-triangle-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the triples of positions in an array of non-negative integers whose values can be the side lengths of a triangle with positive area.

## Idea

Three lengths `x <= y <= z` form a triangle exactly when `x + y > z`; the other two inequalities hold automatically because `z` is the largest. After sorting, fix the largest side `a[k]` and count pairs `i < j < k` with `a[i] + a[j] > a[k]`.

That count is a classic two-pointer sweep: with `i = 0` and `j = k - 1`, if `a[i] + a[j] > a[k]` then every `i'` from `i` to `j - 1` also works with `j` (their values are at least `a[i]`), so add `j - i` at once and move `j` left. Otherwise `a[i]` is too small for any remaining `j`, so move `i` right. Zeros never satisfy the inequality, so they drop out naturally.

## Steps

1. Sort a copy of the array.
2. For each `k` from the end down to 2: set `i = 0`, `j = k - 1`.
3. While `i < j`: if `a[i] + a[j] > a[k]`, add `j - i` and decrease `j`; else increase `i`.
4. Return the total.

## Complexity

- **Time:** O(n²): sorting is O(n log n), and each `k` runs one linear sweep.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place is allowed).

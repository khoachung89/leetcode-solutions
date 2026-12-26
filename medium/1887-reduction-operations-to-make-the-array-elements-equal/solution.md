# 1887. Reduction Operations to Make the Array Elements Equal

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation takes an occurrence of the current largest value and lowers it to the next smaller distinct value present in the array. Count how many operations it takes until all elements are equal.

## Idea

Follow one element instead of the whole process. Every operation moves an element down exactly one "step" in the ladder of distinct values, and the process stops only when everything sits on the bottom step (the minimum). The order of operations does not change how many steps each element travels: an element with value `v` must pass through every distinct value below it, one operation each.

So the answer is the sum over all elements of **the number of distinct values smaller than it**. After sorting, that number is a counter that grows by one every time the value changes.

## Steps

1. Sort a copy of the array.
2. Walk from index 1 with `level = 0`; when `a[i] != a[i - 1]`, increase `level`.
3. Add `level` to the answer at every index.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place is allowed).

With `n <= 5 * 10^4` the answer is below `n^2 / 2`, about 1.25 * 10^9, which still fits a 32-bit signed integer.

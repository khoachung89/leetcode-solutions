# 1502. Can Make Arithmetic Progression From Sequence

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the numbers of an array, put in some order, can have the same difference between every pair of neighbours.

## Idea

If such an order exists, it is monotone, so it is the sorted order (or its reverse). Sort the array and check that every gap equals the first gap.

## Steps

1. Sort a copy of the array.
2. Let `step` be the difference between the first two items.
3. Walk the rest; if any neighbouring difference differs from `step`, return `false`.
4. Return `true`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place is allowed).

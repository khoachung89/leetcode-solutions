# 3551. Minimum Swaps to Sort by Digit Sum

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-swaps-to-sort-by-digit-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each number has a key: its digit sum, with the number itself breaking ties. Count the fewest swaps of two entries that put the array in order of that key.

## Idea

Since the values are distinct, the sorted order is fully determined, so we know for every entry where it must go. That defines a permutation, and a permutation splits into cycles. A cycle of length `L` can be fixed with `L - 1` swaps (each swap puts one element home, the last swap puts two), and no swap can help two different cycles at once, so the answer is `n` minus the number of cycles.

## Steps

1. Compute the digit sum of every value.
2. Sort the indices by `(digit sum, value)`; `order[j]` is the index whose element belongs at position `j`.
3. Walk the cycles of `j -> order[j]`, marking visited positions.
4. Add `length - 1` for each cycle and return the total.

## Complexity

- **Time:** O(n log n) for the sort (digit sums cost O(log V) each).
- **Space:** O(n).

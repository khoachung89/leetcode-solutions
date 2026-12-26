# 1968. Array With Elements Not Equal to Average of Neighbors

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder an array of distinct integers so that no element (other than the two ends) equals the mean of the elements on either side of it. Any such order is accepted.

## Idea

An element can only be the mean of its neighbours if it lies strictly between them. So it is enough to make every inner element either larger than both neighbours or smaller than both: a zigzag `low, high, low, high, ...`.

Sorting gives a rising array. Swapping the pairs at positions `(1, 2)`, `(3, 4)`, ... turns it into a zigzag: after the swap, every odd position holds the larger of its pair and is bigger than the element before it (which came earlier in sorted order), so odd positions are peaks and even positions are valleys. Because the values are distinct, every comparison is strict.

## Steps

1. Sort a copy of `nums`.
2. For `i = 1, 3, 5, ...` while `i + 1 < n`, swap `a[i]` and `a[i + 1]`.
3. Return the array.

## Complexity

- **Time:** O(n log n) for the sort; the swaps are O(n).
- **Space:** O(n) for the copy (O(log n) extra for sorting in place).

## Tests

Many orders are valid, so the tests use the `noAverageNeighbor` validator: the result must be a permutation of `nums` in which `2 * a[i] != a[i - 1] + a[i + 1]` for each inner `i`. Extra cases cover the minimum length 3, a reverse-sorted input, evenly spaced values (where the sorted order fails everywhere) and an even length.

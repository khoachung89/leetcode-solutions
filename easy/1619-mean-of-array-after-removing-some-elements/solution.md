# 1619. Mean of Array After Removing Some Elements

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/mean-of-array-after-removing-some-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Drop the smallest 5% and the largest 5% of an integer array (its length is a multiple of 20) and return the average of what remains.

## Idea

After sorting, the smallest 5% are the first `n / 20` items and the largest 5% are the last `n / 20`. The answer is the plain average of the slice in between. Because the length is a multiple of 20, `n / 20` is an exact whole number, so no rounding question arises.

## Steps

1. Sort a copy of the array.
2. Let `cut = n / 20`.
3. Sum the items from index `cut` to `n - cut - 1` and divide by `n - 2 * cut`.

## Complexity

- **Time:** O(n log n) for sorting. (A selection algorithm could find the two cut points in O(n), but sorting is simpler and the input is small.)
- **Space:** O(n) for the sorted copy.

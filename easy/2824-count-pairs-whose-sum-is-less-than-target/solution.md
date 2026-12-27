# 2824. Count Pairs Whose Sum is Less than Target

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the pairs of distinct positions `i < j` whose two values add up to strictly less than a given target.

## Idea

The answer only depends on which values form pairs, not on their positions, so we may sort. In a sorted array, with a pointer `lo` at the small end and `hi` at the large end: if `a[lo] + a[hi] < target`, then `a[lo]` plus anything between them is also small enough, so all `hi - lo` pairs that start at `lo` count at once and `lo` moves right. Otherwise `a[hi]` is too big for every remaining partner, so `hi` moves left.

## Steps

1. Sort a copy of the array.
2. Set `lo = 0`, `hi = n - 1`, `count = 0`.
3. While `lo < hi`: if `a[lo] + a[hi] < target`, add `hi - lo` and increment `lo`; else decrement `hi`.
4. Return `count`.

## Complexity

- **Time:** O(n log n) for the sort; the scan is O(n).
- **Space:** O(n) for the sorted copy.

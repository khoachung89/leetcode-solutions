# 2567. Minimum Score by Changing Two Elements

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-score-by-changing-two-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The score of an array is its largest gap between two elements plus its smallest gap between two elements. You may change the values of at most two elements; find the lowest score you can reach.

## Idea

Two observations make this small:

- Whatever we do, we can set each changed element equal to some kept element. That makes a duplicate, so the smallest gap becomes 0. The score is then just the spread (max minus min) of the elements we keep.
- To shrink the spread, the changed elements should be extremes. After sorting, changing two elements means keeping a window of `n - 2` consecutive sorted values, and there are only three such windows: drop the two smallest, the two largest, or one of each.

## Steps

1. Sort the array as `a` (length `n >= 3`).
2. Return the minimum of `a[n-1] - a[2]`, `a[n-3] - a[0]` and `a[n-2] - a[1]`.

## Complexity

- **Time:** O(n log n) for sorting (an O(n) scan for the three smallest and three largest also works).
- **Space:** O(n) for the sorted copy.

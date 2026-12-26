# 1509. Minimum Difference Between Largest and Smallest Value in Three Moves

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may change up to three elements of an integer array to any values. Make the gap between the largest and smallest element as small as possible and return that gap.

## Idea

Changing an element is as good as deleting it: we can always set it to some value already inside the remaining range. So the question becomes which three elements to delete. Deleting anything that is not at an extreme cannot shrink the range, so the deleted elements are some `i` of the smallest and `3 - i` of the largest. After sorting, that leaves only four candidates: `a[n - 4 + i] - a[i]` for `i = 0..3`. With four or fewer elements, three changes make everything equal and the answer is 0.

## Steps

1. If `n <= 4`, return 0.
2. Sort a copy of the array.
3. Return the minimum of `a[n - 4 + i] - a[i]` for `i` in `0..3`.

## Complexity

- **Time:** O(n log n) for the sort (a partial selection of the four smallest and largest values would make it O(n)).
- **Space:** O(n) for the sorted copy.

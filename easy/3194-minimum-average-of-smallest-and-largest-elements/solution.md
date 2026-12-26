# 3194. Minimum Average of Smallest and Largest Elements

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-average-of-smallest-and-largest-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An even-length array is emptied in rounds: each round removes its current minimum and maximum and records their average. Return the smallest recorded average.

## Idea

After sorting, round `k` removes exactly the `k`-th smallest and the `k`-th largest element, so the rounds are the pairs `(a[i], a[n-1-i])` read from both ends towards the middle. No simulation of removals is needed. Compare the pair sums as integers and halve only the minimum at the end, which avoids rounding noise.

## Steps

1. Sort a copy of the array.
2. For `i` in `0 .. n/2 - 1`, take the minimum of `a[i] + a[n-1-i]`.
3. Return that minimum divided by 2.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy.

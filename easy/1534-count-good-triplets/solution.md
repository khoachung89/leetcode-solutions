# 1534. Count Good Triplets

**Difficulty:** Easy · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-good-triplets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index triples `i < j < k` where each of the three pairwise absolute differences stays within its own bound: `a` for `(i, j)`, `b` for `(j, k)` and `c` for `(i, k)`.

## Idea

The array holds at most 100 numbers, so there are at most about 160,000 triples: simply try them all. One cheap improvement is to check the `(i, j)` condition before entering the innermost loop, since no `k` can rescue a pair that already fails.

## Steps

1. Loop `i`, then `j > i`. If `|arr[i] - arr[j]| > a`, skip to the next `j`.
2. Loop `k > j` and count the triple when `|arr[j] - arr[k]| <= b` and `|arr[i] - arr[k]| <= c`.
3. Return the count.

## Complexity

- **Time:** O(n³) in the worst case, which is fine for `n <= 100`.
- **Space:** O(1).

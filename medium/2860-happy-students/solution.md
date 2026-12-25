# 2860. Happy Students

**Difficulty:** Medium · **Tags:** Array, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/happy-students/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each student has a number. We choose a group of size `k`; a chosen student is happy when `k` is larger than their number, a student left out is happy when `k` is smaller than their number. Count the groups that make everyone happy.

## Idea

Fix the size `k`. A chosen student needs a value below `k` and a left-out one needs a value above `k`, so a valid group is exactly "all students with value below `k`", and nobody may have value equal to `k`. With the values sorted, that means the group is the first `k` students, and it works when `a[k-1] < k` (the largest chosen one is fine) and `a[k] > k` (the smallest left-out one is fine). For each `k` there is at most one valid group, so we just count the good sizes from `0` to `n`.

## Steps

1. Sort the values into `a`.
2. For each `k` in `0..n`, check `k == 0 or a[k-1] < k` and `k == n or a[k] > k`.
3. Count the sizes that pass both checks.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy.

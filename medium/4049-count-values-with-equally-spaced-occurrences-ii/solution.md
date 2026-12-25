# 4049. Count Values With Equally Spaced Occurrences II

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the distinct values that occur at least three times and whose occurrences form an arithmetic progression of indices: every two consecutive occurrences are the same distance apart.

## Idea
Storing every index list works, but it is enough to remember, per value, three things while scanning: the index of its last occurrence, the gap seen between its first two occurrences, and how many times it occurred. Each new occurrence compares its gap with the remembered one; a single mismatch marks the value as broken for good.

## Steps
1. For each index `i` with value `x`: if `x` is new, store `(i, gap unknown, count 1)`.
2. Otherwise compute `i - last`. If the gap is unknown, store it; if it differs from the stored gap, mark the value broken. Update `last` and the count.
3. Count the values with at least three occurrences whose gap is not broken.

## Complexity
- **Time:** O(n).
- **Space:** O(d) for the d distinct values.

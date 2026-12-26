# 1855. Maximum Distance Between a Pair of Values

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays are both sorted from largest to smallest. A pair of indexes `(i, j)` is good when `i <= j` and the value at `i` in the first array is at most the value at `j` in the second. Return the largest `j - i` over all good pairs, or 0 if there is none.

## Idea

Both arrays only go down. If `nums1[i] > nums2[j]`, every later `j` is even smaller, so this `i` can never pair with anything further right: move `i` forward. If the pair is valid, record `j - i` and move `j` forward to try a longer pair; a later `i` has a smaller value, so it can still use every `j` we have passed. Each pointer only moves forward, giving one linear pass.

A pair with `j < i` never improves the answer, because its distance is negative and `best` starts at 0.

## Steps

1. Set `i = j = best = 0`.
2. While both pointers are inside their arrays:
   - if `nums1[i] > nums2[j]`, advance `i`;
   - otherwise update `best` with `j - i` and advance `j`.
3. Return `best`.

## Complexity

- **Time:** O(n + m), each pointer moves at most to the end of its array.
- **Space:** O(1).

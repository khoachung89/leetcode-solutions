# 1343. Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold

**Difficulty:** Medium · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous blocks of exactly `k` elements whose average is at least a given threshold.

## Idea

The average of `k` numbers is at least `threshold` exactly when their sum is at least `k * threshold`, which avoids division and floating point. Consecutive windows of length `k` share `k - 1` elements, so each new window sum is the old one plus the entering element minus the leaving one.

## Steps

1. Compute `target = k * threshold`.
2. Sum the first `k` elements; count it if the sum reaches `target`.
3. For each `i` from `k` to the end, add `arr[i]`, subtract `arr[i - k]`, and count the window if its sum reaches `target`.
4. Return the count.

## Complexity

- **Time:** O(n), each element enters and leaves the window once.
- **Space:** O(1).

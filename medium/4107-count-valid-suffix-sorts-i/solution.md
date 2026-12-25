# 4107. Count Valid Suffix Sorts I

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-valid-suffix-sorts-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For each start index `i`, keep `nums[0..i-1]` as it is and sort the rest of `nums` from largest to smallest. Count how many choices of `i` produce exactly the array `target`.

## Idea
Sorting the tail from `i` produces `target` exactly when three things hold:

1. The untouched part matches: `nums[0..i-1] == target[0..i-1]`, so `i` is at most the length `L` of the common prefix of the two arrays.
2. The tail of `target` is already in non-increasing order, so `i` is at least `s`, the start of the longest non-increasing suffix of `target`.
3. The tail of `nums` and the tail of `target` hold the same values. Since the prefixes are equal, this is the same as the two whole arrays holding the same multiset of values, which does not depend on `i`.

So the valid `i` form the interval `[s, min(L, n - 1)]`, and the answer is its length (or 0 if it is empty or the multisets differ).

## Steps
1. Compare value counts of `nums` and `target`; if they differ, return 0.
2. Compute `L`, the longest common prefix length.
3. Compute `s`: walk left from `n - 1` while `target[s - 1] >= target[s]`.
4. Return `max(0, min(L, n - 1) - s + 1)`.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the counts.

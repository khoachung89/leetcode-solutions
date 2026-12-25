# 4145. Count Subarrays With Exactly Two Equal Endpoints

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-exactly-two-equal-endpoints/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the subarrays whose first and last elements are the same value and in which that value appears exactly two times.

## Idea

Such a subarray starts at an occurrence of a value and ends at another occurrence of the same value with no occurrence in between: in other words it is defined by two **consecutive** occurrences of one value. A single element does not count (its value occurs once). A value that appears `c` times has `c - 1` consecutive pairs, so the total is `n - (number of distinct values)`.

## Steps

1. Count the distinct values with a hash set.
2. Return `n` minus that count.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.

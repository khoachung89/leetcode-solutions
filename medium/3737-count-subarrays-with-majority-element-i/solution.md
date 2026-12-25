# 3737. Count Subarrays With Majority Element I

**Difficulty:** Medium · **Tags:** Array, Hash Table, Divide and Conquer, Segment Tree, Merge Sort, Counting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-majority-element-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous subarrays in which the value `target` occupies strictly more than half of the positions.

## Idea

This version has at most 1000 elements, so the roughly 500,000 subarrays can all be visited. Fix the left end `i` and extend the right end `j` one step at a time while keeping a running count `hits` of `target`; the subarray `i..j` qualifies when `2 * hits > j - i + 1`. No subarray is rebuilt from scratch, so each one costs O(1).

(Part II, with 10^5 elements, needs the prefix-balance trick: map `target` to +1 and everything else to -1 and count pairs of prefix sums.)

## Steps

1. For each start `i`, set `hits = 0`.
2. For each end `j >= i`, add 1 to `hits` if `nums[j] == target`, and count the subarray when `2 * hits > j - i + 1`.
3. Return the count.

## Complexity

- **Time:** O(n^2).
- **Space:** O(1).

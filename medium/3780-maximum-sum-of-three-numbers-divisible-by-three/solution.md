# 3780. Maximum Sum of Three Numbers Divisible by Three

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-three-numbers-divisible-by-three/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick exactly three elements (at different positions) whose sum is a multiple of 3 so that the sum is as large as possible. Return 0 if no such triple exists.

## Idea

Only the remainders mod 3 matter for divisibility. Three remainders sum to a multiple of 3 only as (0,0,0), (1,1,1), (2,2,2) or (0,1,2). For each pattern, the best choice is the largest elements of the needed remainder classes, so keeping the top three of each class is enough.

## Steps

1. Split the numbers into three lists by remainder and sort each in decreasing order.
2. For each class with at least three numbers, try the sum of its top three.
3. If every class is non-empty, try the sum of the three class maxima.
4. Return the best sum, or 0.

## Complexity

- **Time:** O(n log n) for sorting (O(n) with a top-three scan).
- **Space:** O(n) for the groups.

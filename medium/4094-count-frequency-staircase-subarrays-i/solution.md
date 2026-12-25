# 4094. Count Frequency Staircase Subarrays I

**Difficulty:** Medium · **Tags:** none listed on LeetCode yet · [Problem on LeetCode](https://leetcode.com/problems/count-frequency-staircase-subarrays-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the subarrays whose distinct values, taken in order of first appearance, occur exactly 1, 2, 3, ... times.

## Idea
With `n <= 1500` every start can be extended one element at a time. Give each new value its rank (1 for the first new value, 2 for the second, ...). The subarray qualifies when every value's count equals its rank, so keep a counter `good` of values whose count currently equals their rank and update it in O(1) per added element.

## Steps
1. For every start `left`, clear the count and rank maps and set `good = 0`.
2. Extend `right`: a new value gets the next rank; before incrementing its count, drop it from `good` if it matched; after, add it back if it matches now.
3. If `good` equals the number of distinct values, count the subarray.

## Complexity
- **Time:** O(n^2).
- **Space:** O(n).

# 213. House Robber II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/house-robber-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Houses with given amounts of money stand in a circle, and no two adjacent houses may both be robbed. Find the largest total that can be taken.

## Idea

The circle differs from the straight street of House Robber (problem 198) in one way only: the first and last houses are now adjacent, so they cannot both be robbed. That splits the problem into two straight-line cases: either the last house is left alone (rob among houses `0..n-2`) or the first one is (rob among houses `1..n-1`). Each case is the classic linear DP, and the answer is the better of the two. A single house is a special case, since both ranges would be empty.

## Steps

1. If there is one house, return its value.
2. Define `robLine(lo, hi)`: walk the range keeping `take` (best if the previous house was robbed) and `skip` (best if it was not); for each house, `take' = skip + value`, `skip' = max(take, skip)`.
3. Return `max(robLine(0, n-2), robLine(1, n-1))`.

## Complexity

- **Time:** O(n), two linear passes.
- **Space:** O(1).

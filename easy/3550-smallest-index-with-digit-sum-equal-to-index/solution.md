# 3550. Smallest Index With Digit Sum Equal to Index

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/smallest-index-with-digit-sum-equal-to-index/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the first position `i` of an array whose value has a decimal digit sum equal to `i`, or -1 when there is none.

## Idea

Scan the array from the left, compute each value's digit sum by repeatedly taking `% 10` and dividing by 10, and stop at the first match.

## Steps

1. For each index `i`, compute the digit sum of `nums[i]`.
2. If it equals `i`, return `i`.
3. After the loop, return -1.

## Complexity

- **Time:** O(n * d), with `d` the number of digits per value.
- **Space:** O(1).

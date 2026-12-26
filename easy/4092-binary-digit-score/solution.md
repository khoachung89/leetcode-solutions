# 4092. Binary Digit Score

**Difficulty:** Easy · **Tags:** none listed on LeetCode yet · [Problem on LeetCode](https://leetcode.com/problems/binary-digit-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the 1 bits of two numbers; if the first count is at least the second, return their product, otherwise the second divided by the first (rounded down).

## Idea
Just compute the two popcounts and apply the rule. The first count is never zero because both numbers are at least 1.

## Steps
1. Count the set bits `s1` of `a` and `s2` of `b`.
2. Return `s1 * s2` when `s1 >= s2`, else `s2 // s1`.

## Complexity
- **Time:** O(log a + log b).
- **Space:** O(1).

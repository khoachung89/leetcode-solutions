# 3566. Partition Array into Two Equal Product Subsets

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Recursion, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/partition-array-into-two-equal-product-subsets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split the array into two non-empty groups (every element in exactly one) so that each group's product equals `target`. Return whether this is possible.

## Idea

With at most 12 elements there are only 4096 ways to choose the first group, so try them all. For each choice multiply the chosen values and the remaining values, stopping as soon as a running product passes `target` (all values are positive, so it can only grow). This early stop also keeps the numbers small.

## Steps

1. For each mask from 1 to `2^n - 2`, check that the mask's product equals `target`.
2. If so, check the complement's product too, and return true when both match.
3. Return false after all masks.

## Complexity

- **Time:** O(2^n · n).
- **Space:** O(1).

In C# the target is a `long`; in JS/TS the products compared stay below 2^53, so they are exact.

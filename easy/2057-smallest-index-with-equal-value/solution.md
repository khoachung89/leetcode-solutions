# 2057. Smallest Index With Equal Value

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/smallest-index-with-equal-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the first index `i` whose last decimal digit (`i mod 10`) equals the value stored there, or -1 if no index qualifies.

## Idea

The condition only involves one index and its own value, so the first match found while scanning from the left is the answer. No extra structure is needed.

## Steps

1. Walk the array from index 0.
2. Return `i` as soon as `i % 10 == nums[i]`.
3. If the loop ends, return -1.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

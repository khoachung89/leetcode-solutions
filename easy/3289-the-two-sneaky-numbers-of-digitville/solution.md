# 3289. The Two Sneaky Numbers of Digitville

**Difficulty:** Easy · **Tags:** Array, Hash Table, Math · [Problem on LeetCode](https://leetcode.com/problems/the-two-sneaky-numbers-of-digitville/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array should hold each number from `0` to `n - 1` once, but two of the numbers were added a second time. Return those two numbers, in any order.

## Idea

Values are small and bounded by the array length, so a boolean array works as a "seen" set. The second time a value shows up, it is one of the two repeats.

## Steps

1. Create a boolean array as long as `nums`.
2. For each value, if it was seen before, add it to the result; mark it as seen.
3. Return the two collected values.

## Complexity

- **Time:** O(n).
- **Space:** O(n).

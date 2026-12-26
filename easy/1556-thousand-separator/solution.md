# 1556. Thousand Separator

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/thousand-separator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write a non-negative integer in decimal with a dot between every group of three digits, counting the groups from the right.

## Idea

Groups are anchored at the right end of the number, so the only group that may be shorter than three digits is the leftmost one. Turn the number into a string, slice off three digits at a time from the right, and join the slices with dots.

## Steps

1. Convert `n` to its decimal string `s`.
2. While more than three characters remain, take the last three as a group and drop them.
3. The remaining one to three characters form the leading group.
4. Join the groups, leftmost first, with `"."`.

## Complexity

- **Time:** O(d), where d is the number of digits.
- **Space:** O(d) for the result.

# 970. Powerful Integers

**Difficulty:** Medium · **Tags:** Hash Table, Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/powerful-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Collect every value not above `bound` that can be written as `x^i + y^j` for some non-negative integers `i` and `j`. Each value is listed once, in any order.

## Idea

The bound is at most a million, and a base of at least 2 has only about 20 powers up to it. So the pairs of powers are few (about 400), and we can simply try them all, using a set to drop sums that arise in more than one way. The one trap is a base of 1: its powers are all 1, so the loop over its powers must stop after the first one instead of running forever.

## Steps

1. For `a = 1, x, x², ...` while `a <= bound` (only `a = 1` when `x = 1`):
2. For `b = 1, y, y², ...` while `a + b <= bound` (only `b = 1` when `y = 1`): add `a + b` to a set.
3. Return the set as a list.

## Complexity

- **Time:** O(log_x(bound) · log_y(bound)), at most about 400 pairs.
- **Space:** the same, for the set.

# 2147. Number of Ways to Divide a Long Corridor

**Difficulty:** Hard · **Tags:** Math, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-divide-a-long-corridor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of seats (`S`) and plants (`P`) must be cut by dividers into sections that each contain exactly two seats (plants can go anywhere). Count the ways to place dividers, modulo 10^9 + 7.

## Idea

The seats decide everything. Number them 1, 2, 3, ...: seats 1 and 2 form the first section, 3 and 4 the second, and so on. If the seat count is zero or odd there is no valid division. Otherwise, between seat `2k` and seat `2k + 1` there must be exactly one divider, and it can stand in any of the `p + 1` gaps, where `p` is the number of plants between those two seats. The choices for different boundaries are independent, so the answer is the product of `(p + 1)` over all boundaries.

## Steps

1. Scan the corridor counting seats; reset a plant counter at every seat.
2. Count plants only while the seat count is even and positive (that is, between a pair's second seat and the next pair's first seat).
3. On seat number `2k + 1` with `k >= 1`, multiply the answer by `plants + 1` modulo 10^9 + 7.
4. At the end return the product if the seat count is positive and even, else 0.

The product step needs 64-bit arithmetic in C#; in JavaScript `10^9 * 10^5` is still below 2^53, so plain numbers are exact.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

# 1318. Minimum Flips to Make a OR b Equal to c

**Difficulty:** Medium · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given three positive integers, find the fewest single-bit flips in the first two so that their bitwise OR equals the third.

## Idea

OR works on each bit position separately, so positions do not interact and the total is a sum of per-bit costs:

- If the target bit is 1, at least one of the two bits must be 1: cost 1 if both are 0, otherwise 0.
- If the target bit is 0, both bits must be 0: cost is the number of 1s among them (0, 1 or 2).

## Steps

1. While any of `a`, `b`, `c` is non-zero, read their lowest bits `x`, `y`, `z`.
2. Add the cost above for this position.
3. Shift all three right by one.
4. Return the sum.

## Complexity

- **Time:** O(log max(a, b, c)), at most about 30 bit positions.
- **Space:** O(1).

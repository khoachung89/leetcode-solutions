# 3370. Smallest Number With All Set Bits

**Difficulty:** Easy · **Tags:** Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/smallest-number-with-all-set-bits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the smallest number that is at least `n` and whose binary form is all ones.

## Idea

Numbers made only of one bits are exactly `2^b - 1`: 1, 3, 7, 15, ... Each one is obtained from the previous one by shifting left and adding 1, so we walk this sequence until we reach `n`.

## Steps

1. Start with `x = 1`.
2. While `x < n`, set `x = 2x + 1`.
3. Return `x`.

## Complexity

- **Time:** O(log n), one step per bit.
- **Space:** O(1).

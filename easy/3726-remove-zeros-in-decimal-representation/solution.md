# 3726. Remove Zeros in Decimal Representation

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/remove-zeros-in-decimal-representation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete every 0 digit from the decimal form of `n` and return the resulting number.

## Idea

Read the digits from the least significant end; every non-zero digit goes into the next free place value of the result, zeros are skipped. This avoids string conversions and stays within 64-bit integers.

## Steps

1. `result = 0`, `place = 1`.
2. While `n > 0`: take `d = n % 10`, divide `n` by 10; if `d != 0`, add `d * place` and multiply `place` by 10.
3. Return `result`.

## Complexity

- **Time:** O(number of digits).
- **Space:** O(1).

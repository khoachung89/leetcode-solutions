# 67. Add Binary

**Difficulty:** Medium · **Tags:** Math, String, Bit Manipulation, Simulation · [Problem on LeetCode](https://leetcode.com/problems/add-binary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two non-negative integers are written as strings of `0`s and `1`s. Return their sum, also as a binary string without leading zeros (other than `"0"` itself).

## Idea

Add the strings column by column from the right, exactly as with decimal numbers on paper, except that the base is 2. In each column the total is `carry + bitA + bitB`, which is between 0 and 3:

- the bit written down is `total % 2` (`total & 1`),
- the carry passed left is `total // 2` (`total >> 1`).

The strings can be thousands of characters long, so parsing them into machine integers would overflow; the column method has no such limit.

## Steps

1. Put `i` and `j` on the last characters of `a` and `b`; `carry = 0`.
2. While `i >= 0`, `j >= 0` or `carry` is non-zero:
   - `total = carry` plus the digit at `i` and the digit at `j` when they exist; move both pointers left.
   - Append `total & 1`, set `carry = total >> 1`.
3. The bits were produced from least to most significant, so reverse them and return.

Keeping `carry` in the loop condition writes the extra leading `1` of results like `"1" + "1" = "10"`.

## Complexity

- **Time:** O(max(m, n)).
- **Space:** O(max(m, n)) for the output.

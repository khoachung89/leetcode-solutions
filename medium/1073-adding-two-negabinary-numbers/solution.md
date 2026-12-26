# 1073. Adding Two Negabinary Numbers

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/adding-two-negabinary-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two numbers are written in base -2 as arrays of 0/1 digits, most significant digit first, with no leading zeros. Return their sum in the same form.

## Idea

Add column by column from the right, exactly like school addition, but rethink the carry. Position `k` is worth `(-2)^k`, so the next position is worth `-2` times as much. If a column totals `s`, we need a digit `d` in `{0, 1}` and a carry `c` such that `s = d + (-2) * c`:

- `d = s & 1` (the parity of `s`);
- `c = -(s - d) / 2 = -(s >> 1)` with an arithmetic shift.

The column total is `digit1 + digit2 + carry`, which ranges from -1 to 3, and the carries stay in `{-1, 0, 1}`, so the loop is well behaved:

| s | digit | carry |
| --- | --- | --- |
| -1 | 1 | 1 |
| 0 | 0 | 0 |
| 1 | 1 | 0 |
| 2 | 0 | -1 |
| 3 | 1 | -1 |

A carry of -1 can cancel digits further left (for example 1 + (-1) = 0), so the result may get leading zeros, which we strip, keeping at least one digit.

## Steps

1. Point `i` and `j` at the last digits of the two arrays; set `carry = 0`.
2. While either array has digits left or `carry != 0`: add the available digits and the carry into `s`, append `s & 1`, set `carry = -(s >> 1)`.
3. Remove trailing zeros of the collected digits (they are the leading zeros of the number), keeping at least one.
4. Reverse and return.

## Complexity

- **Time:** O(n + m).
- **Space:** O(n + m) for the result.

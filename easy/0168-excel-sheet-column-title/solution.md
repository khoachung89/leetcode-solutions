# 168. Excel Sheet Column Title

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/excel-sheet-column-title/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn a positive column index into the letter label a spreadsheet shows for that column (1 is `A`, 26 is `Z`, 27 is `AA`, and so on).

## Idea

The labels look like base 26, but there is no zero digit: the letters stand for 1..26. This is "bijective" base 26. If we subtract 1 before taking each digit, the letters become 0..25 and ordinary base conversion works: `n % 26` gives the last letter and `n // 26` moves to the next position.

## Steps

1. While `n > 0`:
   - `n -= 1`.
   - Append the letter `'A' + n % 26`.
   - `n //= 26`.
2. The letters came out last-to-first, so reverse them.

Without the `-1`, 26 would give remainder 0 and an extra leading digit instead of `Z`.

## Complexity

- **Time:** O(log₂₆ n), one step per letter.
- **Space:** O(log₂₆ n) for the result.

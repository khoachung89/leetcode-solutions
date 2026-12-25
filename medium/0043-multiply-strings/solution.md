# 43. Multiply Strings

**Difficulty:** Medium · **Tags:** Math, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/multiply-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two non-negative integers are given as decimal strings, possibly far too long for any built-in number type. Return their product as a string, without converting the whole inputs to numbers or using a big-integer library.

## Idea

Do long multiplication as on paper, but collect all partial products in one array instead of writing separate rows. A product of an `m`-digit and an `n`-digit number has at most `m + n` digits. If we index digits from the left, the product of `num1[i]` and `num2[j]` contributes to position `i + j + 1` (its ones digit) and carries into position `i + j`.

Going from the rightmost digits leftward, each step adds the new single-digit product to what is already at `i + j + 1`, keeps the last digit there and pushes the rest into `i + j`. Position `i + j` may temporarily hold a value of 10 or more; it gets normalised when the loop later treats it as an `i + j + 1` position, or it is position 0, which never exceeds 9.

## Steps

1. If either input is `"0"`, return `"0"` (avoids a result like `"0000"`).
2. Make an array `digits` of `m + n` zeros.
3. For `i` from `m - 1` down to 0, and `j` from `n - 1` down to 0:
   - `total = num1[i] * num2[j] + digits[i + j + 1]`
   - `digits[i + j + 1] = total % 10`, `digits[i + j] += total // 10`
4. Skip a leading zero at `digits[0]` (there can be at most one) and join the rest.

## Complexity

- **Time:** O(m · n).
- **Space:** O(m + n) for the digit array.

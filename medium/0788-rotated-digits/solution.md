# 788. Rotated Digits

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/rotated-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rotating every digit of a number by 180 degrees turns 0, 1, 8 into themselves, swaps 2 with 5 and 6 with 9, and breaks 3, 4, 7. Count the numbers from 1 to `n` that survive the rotation and come out different from the original.

## Idea

A number is good exactly when none of its digits is 3, 4 or 7 and at least one digit is 2, 5, 6 or 9. So each number falls into one of three kinds: broken (0), unchanged (1) or good (2). The kind of `x` follows from the kind of `x / 10` (all digits but the last) and the kind of the last digit: broken if either part is broken, otherwise the larger of the two kinds. Filling a table in increasing order computes each kind in O(1).

## Steps

1. Kinds of single digits: `0,1,8 -> 1`, `2,5,6,9 -> 2`, `3,4,7 -> 0`.
2. For `x` from 0 to `n`: for `x < 10` use the digit table; otherwise combine `kind[x / 10]` with the kind of `x % 10` as above.
3. Count the `x >= 1` whose kind is 2.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the table.

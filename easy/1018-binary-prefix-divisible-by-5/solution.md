# 1018. Binary Prefix Divisible By 5

**Difficulty:** Easy · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/binary-prefix-divisible-by-5/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For a list of bits read as a growing binary number, report for every prefix whether its value is divisible by 5.

## Idea

Appending a bit maps value `v` to `2v + bit`, and divisibility by 5 depends only on `v mod 5`, which follows the same rule: `r -> (2r + bit) mod 5`. Keeping just the remainder avoids the overflow that the real value would hit after about 30 or 60 bits.

## Steps

1. Start with `r = 0`.
2. For each bit, set `r = (2r + bit) % 5` and record whether `r == 0`.
3. Return the recorded list.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output, O(1) extra.

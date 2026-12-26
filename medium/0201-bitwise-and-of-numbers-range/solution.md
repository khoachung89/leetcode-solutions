# 201. Bitwise AND of Numbers Range

**Difficulty:** Medium · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/bitwise-and-of-numbers-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the bitwise AND of every integer from `left` to `right` inclusive, without looping over a range that can hold about two billion numbers.

## Idea

Write `left` and `right` in binary and find the first position (from the top) where they differ: `right` has a 1 there and `left` a 0. Somewhere between them the count passes a number whose bits from that position down are `100...0`, and the number just before it ends in `011...1`. Between those two, every bit from the differing position downward is 0 in at least one number, so all those bits vanish in the AND. The bits above that position are the same in `left` and `right`, and therefore in every number between them, so they survive.

The answer is the common binary prefix of `left` and `right`, padded with zeros.

## Steps

1. `shift = 0`.
2. While `left != right`: shift both right by one and add 1 to `shift`.
3. Return `left << shift`.

(An equivalent loop is `while right > left: right &= right - 1`, which clears the lowest set bit of `right` until it no longer exceeds `left`.)

## Complexity

- **Time:** O(1), at most 31 shifts for 31-bit inputs.
- **Space:** O(1).

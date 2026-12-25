# 137. Single Number II

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/single-number-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every value appears exactly three times except one, which appears once. Return that one, in linear time and constant extra space.

## Idea

XOR no longer works because three copies do not cancel. Instead think per bit: for each bit position, the number of elements with that bit set is `3k` or `3k + 1`, and it is `3k + 1` exactly when the answer has that bit. So we need a counter modulo 3 for every bit.

A counter modulo 3 needs two bits of state. Store the low and high state bits of all 32 counters in two integers `ones` and `twos` and update all positions at once:

- `ones = (ones ^ x) & ~twos`
- `twos = (twos ^ x) & ~ones`

For a set bit of `x` the state moves 0 → 1 (in `ones`) → 2 (in `twos`) → 0. After the whole array every counter is 0 or 1, so `ones` is the answer.

## Steps

1. `ones = twos = 0`.
2. For each `x`, apply the two updates above in that order.
3. Return `ones`.

A more readable alternative: for each of the 32 bits, count the set bits across the array and keep the bit if `count % 3 == 1` (remember the sign bit in languages with fixed-width integers).

## Complexity

- **Time:** O(n).
- **Space:** O(1).

# 2429. Minimize XOR

**Difficulty:** Medium · **Tags:** Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimize-xor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a positive integer `x` that has exactly as many 1 bits as `num2` and makes `x XOR num1` as small as possible.

## Idea

Only the count of 1 bits in `num2` matters; call it `c`. A 1 bit of `x` placed where `num1` also has a 1 removes that bit from the XOR, and higher bits matter more than all lower bits together. So spend the bits greedily on `num1`'s 1 bits from the top. If `num1` runs out of 1 bits before `c` is used up, every extra bit of `x` adds a 1 to the XOR; the cheapest places are the lowest positions that are still 0 in `x`.

## Steps

1. Let `c` be the number of set bits of `num2`.
2. Walk bits of `num1` from 30 down to 0; whenever the bit is 1 and `c > 0`, set it in `x` and decrease `c`.
3. Walk bits from 0 upwards; whenever `c > 0` and the bit is 0 in `x`, set it and decrease `c`.
4. Return `x`.

## Complexity

- **Time:** O(log(max(num1, num2))), about 31 steps per pass.
- **Space:** O(1).

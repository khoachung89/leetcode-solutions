# 1342. Number of Steps to Reduce a Number to Zero

**Difficulty:** Easy · **Tags:** Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly halve a non-negative integer when it is even and subtract one when it is odd. Count the operations needed to reach zero.

## Idea

In binary, halving an even number is a right shift, and subtracting one from an odd number clears its lowest bit. So each 1 bit costs one subtraction and each bit position costs one shift, except that after the top bit is cleared the number is already zero and needs no more shifts. The answer is `bits + ones - 1` for any positive number, and 0 for zero.

## Steps

1. If `num` is 0, return 0.
2. Count the binary length `bits` and the number of 1 bits `ones`.
3. Return `bits + ones - 1`.

## Complexity

- **Time:** O(log num), one look at each bit.
- **Space:** O(1).

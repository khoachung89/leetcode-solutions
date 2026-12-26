# 1404. Number of Steps to Reduce a Number in Binary Representation to One

**Difficulty:** Medium · **Tags:** String, Bit Manipulation, Simulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A positive number is given as a binary string that may be far too long for any integer type. Repeatedly halve it when it is even and add one when it is odd; count the operations needed to reach 1.

## Idea

Dividing by two just drops the last bit, so we can process the string from right to left without ever building the number. The only thing that travels between positions is a carry produced by "+1". At each position the effective bit is the original bit plus the carry:

- effective bit 0 (or 2, i.e. 1 + carry, which is 0 with the carry still pending): the number is even, one division.
- effective bit 1: the number is odd, add one (the bit becomes 0 and a carry of 1 moves left), then divide: two steps.

Once a carry appears it never disappears, because the bits we meet after it are either 0+1 = 1 (odd, carry again) or 1+1 = 2 (carry kept). When we reach the leading 1, a pending carry turns it into `10`, which needs one last division.

## Steps

1. `steps = 0`, `carry = 0`.
2. For `i` from the last index down to 1: `bit = s[i] + carry`. If `bit == 1`, add 2 to `steps` and set `carry = 1`; otherwise add 1.
3. Return `steps + carry`.

## Complexity

- **Time:** O(n), one pass over the string.
- **Space:** O(1).

# 2980. Check if Bitwise OR Has Trailing Zeros

**Difficulty:** Easy · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether you can pick two or more numbers from the array whose bitwise OR ends in at least one zero bit.

## Idea

The lowest bit of an OR is 0 only if every chosen number has lowest bit 0, that is every chosen number is even. So the question is just whether the array has at least two even numbers; then picking exactly those two works.

## Steps

1. Count the even numbers.
2. Return whether the count is at least 2 (the loop can stop early once it reaches 2).

## Complexity

- **Time:** O(n).
- **Space:** O(1).

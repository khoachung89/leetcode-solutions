# 1558. Minimum Numbers of Function Calls to Make Target Array

**Difficulty:** Medium · **Tags:** Array, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from an all-zero array, we may either add 1 to a single element or double every element at once. Find the fewest operations that produce a given target array.

## Idea

Think in binary. Building one number from 0 with "+1" and "x2" is like writing its bits from the most significant end: every doubling shifts left, every "+1" sets the lowest bit. So a number needs one "+1" per set bit and (bit length - 1) doublings. The "+1" calls are private to each element, but a doubling acts on the whole array, so all elements can share the same doublings: the count needed is just that of the element with the longest binary form. Adding these two parts gives an answer that is also a lower bound, since every set bit needs its own "+1" and the widest element needs that many doublings.

## Steps

1. Sum the number of set bits over all elements.
2. Find the largest bit length `L` among the elements.
3. Return the sum plus `max(L - 1, 0)` (an all-zero array needs nothing).

## Complexity

- **Time:** O(n log M), where M is the largest value.
- **Space:** O(1).

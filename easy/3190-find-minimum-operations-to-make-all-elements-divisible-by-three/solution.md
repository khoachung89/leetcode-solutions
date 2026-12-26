# 3190. Find Minimum Operations to Make All Elements Divisible by Three

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation adds 1 to or subtracts 1 from any element. Find the fewest operations after which every element is a multiple of 3.

## Idea

Elements are independent. A multiple of 3 needs nothing. Remainder 1 drops to a multiple with one subtraction; remainder 2 reaches one with one addition. So every non-multiple costs exactly one operation.

## Steps

1. Count the elements with `x mod 3 != 0`.
2. Return that count.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

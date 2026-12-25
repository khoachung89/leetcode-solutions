# 2513. Minimize the Maximum of Two Arrays

**Difficulty:** Medium · **Tags:** Math, Binary Search, Number Theory, Least Common Multiple, Inclusion-Exclusion Principle · [Problem on LeetCode](https://leetcode.com/problems/minimize-the-maximum-of-two-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Fill two arrays with distinct positive integers (no number may appear in both): the first needs `uniqueCnt1` numbers none divisible by `divisor1`, the second needs `uniqueCnt2` numbers none divisible by `divisor2`. Return the smallest possible value of the largest number used.

## Idea

If a maximum `x` works, any larger one does too, so binary search on `x`. For a fixed `x`, count with inclusion-exclusion over `1..x`:

- numbers allowed in array 1: `x - x / divisor1`; this must be at least `uniqueCnt1`;
- numbers allowed in array 2: `x - x / divisor2`; at least `uniqueCnt2`;
- numbers allowed in at least one array (not divisible by both, i.e. not by `lcm`): `x - x / lcm`; at least `uniqueCnt1 + uniqueCnt2`.

These three conditions are also sufficient: give array 1 first the numbers only it may take, array 2 the numbers only it may take, and split the shared numbers to cover what is still missing. Since both divisors are at least 2, `x = 2 · (uniqueCnt1 + uniqueCnt2)` always satisfies them, which bounds the search.

## Steps

1. Compute `lcm = divisor1 / gcd · divisor2` in 64-bit arithmetic (it can reach `10^10`).
2. Binary search the smallest `x` in `[1, 2·(uniqueCnt1 + uniqueCnt2)]` for which the three counts are big enough.
3. Return it.

## Complexity

- **Time:** O(log(uniqueCnt1 + uniqueCnt2) + log(min(divisor1, divisor2))).
- **Space:** O(1).

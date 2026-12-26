# 3411. Maximum Subarray With Equal Products

**Difficulty:** Easy · **Tags:** Array, Math, Sliding Window, Enumeration, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-subarray-with-equal-products/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a subarray good when the product of its elements equals its lcm times its gcd. Return the length of the longest good subarray (the values are small positive integers).

## Idea

The array is short, so we can try every start `i` and extend the end `j`, keeping the running product, gcd and lcm (each updated in O(1) from the previous step). The only danger is the product growing huge. But the right side is bounded: with values at most 10, the lcm divides `2520` and the gcd is at most 10, so `lcm · gcd <= 25200`. The product never shrinks (all values are at least 1), so once it exceeds 25200 no longer subarray from this start can be good, and we stop. This also keeps every number small in every language.

Any two elements form a good subarray (`a · b = lcm(a, b) · gcd(a, b)`), so the answer is at least 2 when there are two elements.

## Steps

1. For each start `i`: `prod = 1`, `g = 0`, `l = 1`.
2. For `j = i, i+1, ...`: multiply `prod`; stop if it exceeds 25200; update `g = gcd(g, x)` and `l = lcm(l, x)`; if `prod == l · g`, record `j - i + 1`.
3. Return the best length.

## Complexity

- **Time:** O(n² · log V) in the worst case (long runs of 1s), tiny for n <= 100.
- **Space:** O(1).

# 1975. Maximum Matrix Sum

**Difficulty:** Medium · **Tags:** Array, Greedy, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-matrix-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a square matrix we may repeatedly pick two cells that share a side and negate both. Find the largest sum of all elements we can reach.

## Idea

Negating neighbours in a chain moves a minus sign along any path: flipping `(a, b)` then `(b, c)` leaves `b` unchanged and negates `a` and `c`. So any two cells, wherever they are, can be negated together, and the number of negative values can only change by an even amount. If the count of negatives is even, all of them can be made positive and the answer is the sum of absolute values. If it is odd, exactly one value must stay negative, and the best choice is the one with the smallest absolute value, which costs `2 * min|x|` from the sum of absolute values. A zero in the matrix makes that cost 0, which the formula handles on its own.

## Steps

1. Sum the absolute values, count the negative entries and track the smallest absolute value.
2. If the count of negatives is odd, subtract twice the smallest absolute value.
3. Return the sum (64-bit in C#, since it can exceed 2^31).

## Complexity

- **Time:** O(n^2), one pass over the matrix.
- **Space:** O(1).

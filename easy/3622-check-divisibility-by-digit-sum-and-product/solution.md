# 3622. Check Divisibility by Digit Sum and Product

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether `n` is divisible by the sum of its digits plus the product of its digits.

## Idea

Peel the digits with `% 10` and `/ 10`, accumulating the sum and the product, then test one remainder. The divisor is always at least 1 because the digit sum of a positive number is positive.

## Steps

1. Extract each digit, adding it to the sum and multiplying it into the product.
2. Return whether `n % (sum + product) == 0`.

## Complexity

- **Time:** O(number of digits).
- **Space:** O(1).

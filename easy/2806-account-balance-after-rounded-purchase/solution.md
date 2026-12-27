# 2806. Account Balance After Rounded Purchase

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/account-balance-after-rounded-purchase/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You start with 100 dollars and buy something whose price is first rounded to the nearest multiple of 10 (a price ending in 5 rounds up). Return the balance left.

## Idea

Rounding to the nearest ten with ties going up is `(p + 5) // 10 * 10`: adding 5 pushes any last digit of 5 or more over the next ten, and integer division then drops the units. Subtract that from 100.

## Steps

1. `rounded = (purchaseAmount + 5) // 10 * 10`.
2. Return `100 - rounded`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).

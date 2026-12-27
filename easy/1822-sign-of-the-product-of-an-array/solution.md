# 1822. Sign of the Product of an Array

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/sign-of-the-product-of-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Return 1, -1 or 0 according to whether the product of all array elements is positive, negative or zero.

## Idea
The product itself overflows quickly, and we do not need it. A single zero makes it zero; otherwise its sign depends only on whether the number of negative elements is odd or even.

## Steps
1. Start with `sign = 1`.
2. For each element: if it is 0 return 0; if it is negative flip `sign`.
3. Return `sign`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).

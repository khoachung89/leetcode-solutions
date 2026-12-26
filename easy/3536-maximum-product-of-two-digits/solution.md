# 3536. Maximum Product of Two Digits

**Difficulty:** Easy · **Tags:** Math, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-two-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick two digits from two different positions of a positive integer (at least two digits long) and return the largest product they can make. The two digits may have the same value.

## Idea

Digits are never negative, so a product only grows when either factor grows. The best pair is therefore simply the two largest digits, counting repeated values separately. There is no need to sort: keep the largest and second largest digit while peeling digits off with `% 10`.

## Steps

1. Set `best = second = 0`.
2. While `n > 0`, take `d = n % 10` and divide `n` by 10.
3. If `d >= best`, shift `best` into `second` and store `d` in `best`; otherwise, if `d > second`, store it in `second`.
4. Return `best * second`.

Using `>=` in step 3 makes a repeated maximum (such as the two 2s of 22) fill both slots.

## Complexity

- **Time:** O(number of digits), at most 10 for a 32-bit input.
- **Space:** O(1).

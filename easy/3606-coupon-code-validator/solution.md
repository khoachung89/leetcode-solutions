# 3606. Coupon Code Validator

**Difficulty:** Easy · **Tags:** Array, Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/coupon-code-validator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each coupon has a code, a business line and an active flag. Keep the coupons whose code is non-empty and made only of letters, digits and underscores, whose business line is one of `electronics`, `grocery`, `pharmacy`, `restaurant`, and which are active. Return their codes ordered by business line (in that order) and then by code.

## Idea

This is a filter followed by a sort with a composite key. Map each allowed business line to its rank (0..3); a line missing from that map is invalid. Then sort the kept pairs `(rank, code)`; comparing codes must be plain character-code (ordinal) order, so `"B" < "_" < "a"`.

## Steps

1. Build the rank map for the four business lines.
2. Keep coupon `i` if it is active, its line is in the map, and its code is non-empty with only `[A-Za-z0-9_]`.
3. Sort by `(rank, code)` and return the codes.

## Complexity

- **Time:** O(L + k log k · c), where `L` is the total input length, `k` the kept coupons and `c` the code length.
- **Space:** O(k).

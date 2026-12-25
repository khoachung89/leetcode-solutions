# 3732. Maximum Product of Three Elements After One Replacement

**Difficulty:** Medium · **Tags:** Array, Math, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Replace exactly one element with any integer in `[-10^5, 10^5]`, then choose three elements at different indexes with the largest possible product; return that product.

## Idea

Use the replaced element as one of the three: set it to `10^5` or `-10^5` to match the sign of the product of the other two, giving `10^5 * |a| * |b|`. That is maximised by the two largest absolute values among the remaining elements. No choice that leaves the replaced element out can do better, because every original value has absolute value at most `10^5`. With `n >= 3` there is always a third index to replace.

## Steps

1. Find the two largest absolute values in one pass.
2. Return their product times 100000 (a 64-bit value).

## Complexity

- **Time:** O(n).
- **Space:** O(1).

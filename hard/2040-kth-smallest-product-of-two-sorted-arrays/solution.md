# 2040. Kth Smallest Product of Two Sorted Arrays

**Difficulty:** Hard · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/kth-smallest-product-of-two-sorted-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two sorted integer arrays (values may be negative or zero) define a product for every pair that takes one value from each. Return the k-th smallest of all these products (counted 1-based, duplicates included).

## Idea

There are far too many products to list, but it is cheap to answer the reverse question: how many products are at most `x`? For a fixed `a` from the first array, the products `a * b` along the sorted second array are monotone: non-decreasing when `a >= 0` and non-increasing when `a < 0`. So a binary search inside the second array counts the products `<= x` for that `a`. The count is non-decreasing in `x`, so a second binary search over the value range `[-10^10, 10^10]` finds the smallest `x` whose count reaches `k`; that `x` is the answer, because it must itself be a product.

## Steps

1. Define `count(x)`: for every `a` in `nums1`
   - if `a >= 0`, binary search the length of the prefix of `nums2` where `a * b <= x`;
   - if `a < 0`, binary search where the suffix with `a * b <= x` starts and add its length.
   (The Python version does the same with `bisect` and floor/ceil division by `a`.)
2. Binary search `x` in `[-10^10, 10^10]`: if `count(mid) >= k` move `hi` to `mid`, else `lo = mid + 1`.
3. Return `lo`.

Products reach `10^10`, so use 64-bit integers (`long` in C#; JS numbers are exact here).

## Complexity

- **Time:** O(n log m log R) with R = 2 * 10^10, about 35 outer steps.
- **Space:** O(1) besides the input.

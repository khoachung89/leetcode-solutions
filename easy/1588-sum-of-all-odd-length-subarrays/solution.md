# 1588. Sum of All Odd Length Subarrays

**Difficulty:** Easy · **Tags:** Array, Math, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/sum-of-all-odd-length-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up the sums of every contiguous subarray whose length is odd.

## Idea

Instead of listing subarrays, ask how many odd-length subarrays contain `arr[i]`; its contribution is `arr[i]` times that count.

A subarray containing index `i` picks a start among `i + 1` positions (`0..i`) and an end among `n - i` positions (`i..n-1`), so there are `(i + 1)(n - i)` of them. Its length is odd when the number of elements left of `i` and the number right of `i` have the same parity. Counting those pairs shows that the odd-length ones are `ceil((i + 1)(n - i) / 2)`: the extra one, when the total is odd, goes to the odd side because the single-element subarray `[i]` has length 1.

## Steps

1. For each index `i`, compute `k = (i + 1) * (n - i)`.
2. Add `arr[i] * ((k + 1) / 2)` (integer division) to the total.
3. Return the total.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

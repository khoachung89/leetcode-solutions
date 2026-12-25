# 2425. Bitwise XOR of All Pairings

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Brainteaser · [Problem on LeetCode](https://leetcode.com/problems/bitwise-xor-of-all-pairings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Form `a ^ b` for every pair with `a` from the first array and `b` from the second, then XOR all of those results together. Return the final value.

## Idea

XOR is associative and commutative, so the grand total is just the XOR of every element, each taken as many times as it occurs in the pairs. An element of `nums1` meets every element of `nums2`, so it occurs `len(nums2)` times; an element of `nums2` occurs `len(nums1)` times. Since `x ^ x = 0`, an even count cancels and an odd count leaves one copy. Therefore:

- if `len(nums2)` is odd, the XOR of all of `nums1` stays in the answer;
- if `len(nums1)` is odd, the XOR of all of `nums2` stays in the answer.

No pair ever has to be built (there can be 10^10 of them).

## Steps

1. Start with `result = 0`.
2. If `nums2` has odd length, XOR every element of `nums1` into `result`.
3. If `nums1` has odd length, XOR every element of `nums2` into `result`.
4. Return `result`.

## Complexity

- **Time:** O(m + n).
- **Space:** O(1).

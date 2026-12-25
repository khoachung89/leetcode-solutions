# 2433. Find The Original Array of Prefix Xor

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-original-array-of-prefix-xor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We are given the running XOR of an unknown array (entry `i` is the XOR of its first `i + 1` values). Recover the array.

## Idea

This is the XOR version of turning prefix sums back into values. Since `pref[i] = pref[i - 1] ^ arr[i]` and XOR is its own inverse, XOR both sides with `pref[i - 1]` to get `arr[i] = pref[i - 1] ^ pref[i]`. The first value is `pref[0]` itself.

## Steps

1. `arr[0] = pref[0]`.
2. For `i >= 1`, `arr[i] = pref[i - 1] ^ pref[i]`.
3. Return `arr`.

## Complexity

- **Time:** O(n).
- **Space:** O(1) beyond the output.

# 556. Next Greater Element III

**Difficulty:** Medium · **Tags:** Math, Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/next-greater-element-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange the digits of a positive integer `n` to get the smallest number that is strictly larger than `n`. Return `-1` if there is none or if it does not fit in a signed 32-bit integer.

## Idea

This is the next permutation of the digit string. To grow the number by as little as possible, change it as far to the right as possible. Scanning from the right, the digits rise until the first position `i` where `d[i] < d[i+1]`; everything after `i` is non-increasing and already the largest arrangement of those digits. Replace `d[i]` with the smallest larger digit from the suffix, then put the suffix in its smallest order (it is still non-increasing, so reversing it is enough).

## Steps

1. Turn `n` into a list of digits.
2. Find the largest `i` with `d[i] < d[i+1]`. If there is none, return `-1`.
3. Find the rightmost `j > i` with `d[j] > d[i]` and swap `d[i]` and `d[j]`.
4. Reverse `d[i+1..]`.
5. Convert back to a number (as a 64-bit value in C#). Return it if it is at most 2^31 - 1, otherwise `-1`.

## Complexity

- **Time:** O(k) where k is the number of digits (at most 10).
- **Space:** O(k) for the digit list.

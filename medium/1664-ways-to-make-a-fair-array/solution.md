# 1664. Ways to Make a Fair Array

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/ways-to-make-a-fair-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the indices whose removal leaves an array where the values at even positions and the values at odd positions have equal sums (positions renumbered after the removal).

## Idea

Removing index `i` does not touch anything before `i`, and shifts everything after `i` one place left, so every later element swaps parity. So the new even sum is (even-indexed sum before `i`) + (odd-indexed sum after `i`), and the new odd sum is (odd-indexed sum before `i`) + (even-indexed sum after `i`). With the totals for each parity and a running prefix, each index is checked in O(1).

## Steps

1. Compute `evenTotal` and `oddTotal` over the whole array.
2. Walk the array keeping `leftEven` and `leftOdd`, the parity sums strictly before `i`.
3. The sums after `i` are the totals minus the left part minus `nums[i]` on its own parity.
4. Count `i` if `leftEven + rightOdd == leftOdd + rightEven`, then add `nums[i]` to its left sum.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

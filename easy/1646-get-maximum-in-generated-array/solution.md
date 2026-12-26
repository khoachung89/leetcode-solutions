# 1646. Get Maximum in Generated Array

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/get-maximum-in-generated-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
An array of length `n + 1` is defined by a recurrence: it starts with 0 and 1, an even index copies the value at half its index, and an odd index adds the two values around half its index. Return the largest value in the array.

## Idea
Each entry depends only on entries with smaller indexes, so filling the array from left to right is enough. Keep a running maximum while filling. Watch the tiny cases: for `n = 0` the array is just `[0]`.

## Steps
1. If `n == 0`, return 0.
2. Create `nums` of size `n + 1` with `nums[1] = 1`.
3. For `i` from 2 to `n`: `nums[i] = nums[i / 2]` when `i` is even, otherwise `nums[i / 2] + nums[i / 2 + 1]`; update the maximum.
4. Return the maximum (at least 1 once `n >= 1`).

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the array.

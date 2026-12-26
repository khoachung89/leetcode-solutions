# 3950. Exactly One Consecutive Set Bits Pair

**Difficulty:** Easy · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/exactly-one-consecutive-set-bits-pair/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Decide whether the binary form of `n` has exactly one place where two neighbouring bits are both 1. Overlapping pairs count separately, so `111` has two pairs.

## Idea
`n & (n >> 1)` lines every bit up with its left neighbour: its bit `i` is 1 exactly when bits `i` and `i + 1` of `n` are both 1. So the number of adjacent pairs is the popcount of `pairs = n & (n >> 1)`. Exactly one pair means `pairs` is a power of two: non-zero and `pairs & (pairs - 1) == 0`.

## Steps
1. `pairs = n & (n >> 1)`.
2. Return `pairs != 0 && (pairs & (pairs - 1)) == 0`.

## Complexity
- **Time:** O(1).
- **Space:** O(1).

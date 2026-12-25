# 3790. Smallest All-Ones Multiple

**Difficulty:** Medium · **Tags:** Hash Table, Math · [Problem on LeetCode](https://leetcode.com/problems/smallest-all-ones-multiple/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For a positive integer `k`, find the shortest number written only with the digit 1 (1, 11, 111, ...) that `k` divides, and return how many digits it has, or `-1` if there is none.

## Idea
The numbers themselves explode in size, but we only care about them **modulo `k`**: the next repunit is `old * 10 + 1`, so its remainder is `(rem * 10 + 1) % k`.

- If `k` is even or a multiple of 5, no repunit works: every repunit ends in 1.
- Otherwise there are only `k` possible remainders, so within `k` steps a remainder repeats. Since `gcd(10, k) = 1`, the step `r -> 10r + 1` can be undone, so the first repeat goes back to the start, the remainder 0 of the "empty" repunit. Hence a remainder of 0 appears within `k` steps.

This is the same task as LeetCode 1015.

## Steps
1. If `k % 2 == 0` or `k % 5 == 0`, return `-1`.
2. Starting from `rem = 0`, repeat `rem = (rem * 10 + 1) % k` for lengths `1..k`; return the first length with `rem == 0`.

## Complexity
- **Time:** O(k).
- **Space:** O(1).

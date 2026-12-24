# 3317. Find the Number of Possible Ways for an Event

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each of `n` performers is assigned to one of `x` stages; every stage that gets at least one performer forms a band, and each band receives a score from 1 to `y`. Count the different outcomes (assignment plus scores) modulo `10^9 + 7`.

## Idea

Group outcomes by `j`, the number of stages actually used. Choose those stages in `C(x, j)` ways, assign the performers so that each chosen stage gets at least one (a surjection onto `j` labelled stages), and score the `j` bands in `y^j` ways:

`answer = sum over j of C(x, j) · surj(n, j) · y^j`.

The number of surjections satisfies `surj(i, j) = j · (surj(i-1, j) + surj(i-1, j-1))`: the `i`-th performer either joins one of the `j` stages already used, or is the first on one of the `j` stages (the other `i-1` performers then covering the remaining `j-1`). Updating `j` from high to low lets one array hold it.

## Steps

1. Fill `f[j] = surj(n, j)` for `j = 0..x` with the recurrence, row by row, using a single array updated from right to left.
2. Walk `j = 1..x`, keeping `C(x, j)` (multiply by `x - j + 1` and the modular inverse of `j`) and `y^j`.
3. Add `C(x, j) · f[j] · y^j` to the answer modulo `10^9 + 7`. JavaScript splits each multiplication to stay within exact double precision.

## Complexity

- **Time:** O(n · x + x log MOD).
- **Space:** O(x).

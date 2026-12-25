# 3361. Shift Distance Between Two Strings

**Difficulty:** Medium · **Tags:** Array, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/shift-distance-between-two-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each letter of `s` must become the letter at the same position in `t`. One step moves a letter forward in the alphabet (z wraps to a) at a cost depending on the letter it leaves, or backward (a wraps to z) at a cost depending on the letter it leaves. Find the cheapest total.

## Idea

Each position is independent, and the best way to turn letter `x` into `y` is to go only forward or only backward (mixing directions repeats letters for nothing). Going forward costs `nextCost[x] + ... + nextCost[y-1]` around the circle; going backward costs `previousCost[x] + previousCost[x-1] + ... + previousCost[y+1]`. Prefix sums over the alphabet written twice (52 entries) turn each wrap-around range into one subtraction.

## Steps

1. Build prefix sums `nxt` and `prv` over indexes `0..51` (index `i` uses cost `i mod 26`).
2. For each position: forward cost `nxt[y'] - nxt[x]` with `y' = y + 26` if `y < x`; backward cost `prv[x' + 1] - prv[y + 1]` with `x' = x + 26` if `x < y`.
3. Add the smaller of the two; return the total (64-bit).

## Complexity

- **Time:** O(n + 26).
- **Space:** O(1).

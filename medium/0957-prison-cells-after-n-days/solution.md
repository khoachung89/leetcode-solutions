# 957. Prison Cells After N Days

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/prison-cells-after-n-days/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Eight cells are each 0 or 1. Every day each inner cell becomes 1 if its two neighbours were equal the day before, and 0 otherwise; the two end cells always become 0. Return the cells after `n` days, where `n` can be up to 10⁹.

## Idea

There are at most 2⁸ = 256 states, so the sequence of states must repeat soon. Pack the row into one byte, simulate, and record when each state was first seen. The first repeat reveals the cycle length; skip all whole cycles with `n %= cycle` and simulate the few remaining days.

With bits, one day is a single expression: bit `i` of `s << 1` is cell `i - 1` and bit `i` of `s >> 1` is cell `i + 1`, so the new row is `~((s << 1) ^ (s >> 1)) & 0b01111110` (the mask clears the two ends).

## Steps

1. Pack `cells` into `state`, cell `i` as bit `i`.
2. While days remain: if `state` was seen before with `left` days remaining, set `n %= left - n` once; record `state -> n`; advance one day.
3. Unpack the final state into eight values.

## Complexity

- **Time:** O(256) at most, independent of `n`.
- **Space:** O(256) for the map of seen states.

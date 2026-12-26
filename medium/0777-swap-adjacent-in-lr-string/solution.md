# 777. Swap Adjacent in LR String

**Difficulty:** Medium · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/swap-adjacent-in-lr-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Strings over `L`, `R` and `X` can be changed by turning `XL` into `LX` or `RX` into `XR`. Decide whether `start` can be turned into `result` with such moves.

## Idea

Read the moves as pieces sliding through empty cells: an `L` can only slide left over `X`s, an `R` only right, and no piece ever jumps over another. So:

- with the `X`s removed, both strings must be the same sequence of `L`s and `R`s;
- the k-th `L` in `start` must be at or to the right of the k-th `L` in `result`;
- the k-th `R` in `start` must be at or to the left of the k-th `R` in `result`.

These conditions are also sufficient, so two pointers that pair up the pieces in order check everything.

## Steps

1. Keep `i` in `start` and `j` in `result`.
2. Move each pointer past `X`s. If either reaches the end, return whether both did.
3. If the characters differ, return false. If it is `L` and `i < j`, or `R` and `i > j`, return false.
4. Advance both pointers and repeat.

## Complexity

- **Time:** O(n), each pointer moves forward only.
- **Space:** O(1).

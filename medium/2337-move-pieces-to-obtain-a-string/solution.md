# 2337. Move Pieces to Obtain a String

**Difficulty:** Medium · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/move-pieces-to-obtain-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string holds `L` pieces, `R` pieces and blanks `_`. An `L` may slide left and an `R` may slide right, one blank at a time, never jumping over another piece. Decide whether `start` can be turned into `target`.

## Idea

Pieces can never pass each other, so the sequence of letters (with blanks removed) must be the same in both strings. Then match the k-th piece of `start` with the k-th piece of `target`: an `L` can only end at the same index or further left, an `R` only at the same index or further right. These two conditions are also sufficient, because pieces that keep their order and each move in their allowed direction never need to cross.

## Steps

1. Keep pointer `i` in `start` and `j` in `target`.
2. Advance each pointer past blanks.
3. If either pointer reached the end, the answer is whether both did.
4. If the letters differ, return false.
5. If it is an `L` with `i < j`, or an `R` with `i > j`, return false.
6. Move both pointers one step and repeat.

## Complexity

- **Time:** O(n), each pointer passes the string once.
- **Space:** O(1).

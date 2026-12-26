# 779. K-th Symbol in Grammar

**Difficulty:** Medium · **Tags:** Math, Bit Manipulation, Recursion · [Problem on LeetCode](https://leetcode.com/problems/k-th-symbol-in-grammar/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Row 1 is `0`. Each next row replaces every `0` of the row above with `01` and every `1` with `10`. Return the `k`-th symbol (1-indexed) of row `n`.

## Idea

The rows form a complete binary tree: the symbol at 0-based position `p` of a row has children at `2p` (same symbol) and `2p + 1` (flipped symbol). The path from the root to position `k - 1` of any row is given by the binary digits of `k - 1`, where a `1` means "go to the right child" and so flips the symbol. Starting from `0`, the result is therefore the parity of the number of `1` bits in `k - 1`. The row number `n` does not matter beyond bounding `k`.

## Steps

1. Compute `x = k - 1`.
2. Count the set bits of `x`.
3. Return that count modulo 2.

## Complexity

- **Time:** O(log k) (or O(1) with a hardware popcount).
- **Space:** O(1).

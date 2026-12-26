# 1573. Number of Ways to Split a String

**Difficulty:** Medium · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-split-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ways to cut a binary string into three non-empty consecutive pieces that hold the same number of `'1'` characters, modulo 1e9 + 7.

## Idea

If the total number of ones is not divisible by 3 there is no split. Otherwise each piece must hold exactly `k = total / 3` ones, which pins each cut to a window of zeros: the first cut can go anywhere after the `k`-th one and up to the `(k+1)`-th one, giving `pos[k] - pos[k-1]` choices (0-based positions of the ones). The second cut likewise has `pos[2k] - pos[2k-1]` choices, independently. The answer is their product.

With no ones at all, any two of the `n - 1` gaps between characters work: `C(n - 1, 2)`.

## Steps

1. Collect the indexes of the ones.
2. No ones: return `(n - 1)(n - 2) / 2 mod p`.
3. Count not divisible by 3: return 0.
4. Return `(pos[k] - pos[k-1]) · (pos[2k] - pos[2k-1]) mod p`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the positions (O(1) is possible with counters).

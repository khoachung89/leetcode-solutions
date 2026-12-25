# 717. 1-bit and 2-bit Characters

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/1-bit-and-2-bit-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A bit string is made of two kinds of characters: a single `0`, or a pair starting with `1` (`10` or `11`). The array always ends in `0`. Decide whether that last `0` must be read as a one-bit character on its own.

## Idea

Decoding from the left is unambiguous: a `0` is always a whole character and a `1` always takes the next bit with it. So just decode: jump 1 position on a `0` and 2 on a `1`. If the walk lands exactly on the last index, the final `0` stands alone; if it jumps past it, the final `0` was the second half of a pair.

## Steps

1. Start at `i = 0`; let `last = n - 1`.
2. While `i < last`, add `bits[i] + 1` to `i`.
3. Return whether `i == last`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

# 187. Repeated DNA Sequences

**Difficulty:** Medium · **Tags:** Hash Table, String, Bit Manipulation, Sliding Window, Rolling Hash, Hash Function, Z Algorithm, Boyer–Moore String-Search Algorithm · [Problem on LeetCode](https://leetcode.com/problems/repeated-dna-sequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a DNA string over the letters `A`, `C`, `G`, `T`, list every 10-letter substring that appears at least twice (overlaps allowed), each listed once, in any order.

## Idea

Slide a window of length 10 and remember which windows were already seen. Storing each window as a string works, but every step costs O(10) to slice and hash. With only four letters, each one fits in 2 bits, so a window is a 20-bit integer. Moving the window one step is: shift left by 2, OR in the new letter, and mask off the bits that fell out. Two hash sets then track "seen once" and "already reported".

## Steps

1. If the string has at most 10 letters, return an empty list.
2. Map `A, C, G, T` to `0, 1, 2, 3`; `mask = 2^20 - 1`.
3. For each index `i`: `window = ((window << 2) | code) & mask`.
4. Once `i >= 9` the window is full:
   - If `window` is not in `seen`, add it.
   - Otherwise, if it is not in `added`, add it there and output the substring ending at `i`.
5. Return the collected substrings.

## Complexity

- **Time:** O(n): constant work per letter, plus copying 10 letters for each sequence reported.
- **Space:** O(n) for the sets.

# 2306. Naming a Company

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/naming-a-company/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of distinct words, count the ordered pairs of words whose first letters, when swapped, give two words that are both absent from the list. Each such pair forms a valid name.

## Idea

Swapping first letters only matters between words with **different** first letters (same letter gives back the original words). Split each word into its first letter and its suffix, and group suffixes by first letter.

Take two letters `a` and `b`. A suffix `s` from group `a` becomes `b + s` after the swap; that word exists exactly when `s` is also in group `b`. So suffixes in both groups are useless, and every other suffix of `a` pairs with every other suffix of `b`. With `common = |A ∩ B|` the number of valid ordered pairs between the two groups is `2 * (|A| - common) * (|B| - common)`. There are only 26 * 25 / 2 letter pairs, so this turns an O(n^2) pair check into about 325 set intersections.

## Steps

1. Build 26 sets: `groups[c]` holds the suffixes of words starting with letter `c`.
2. For every pair of letters `a < b` with non-empty groups, count `common`, the suffixes present in both.
3. Add `2 * (|A| - common) * (|B| - common)` to the answer (the factor 2 counts both orders).
4. Return the total, which can exceed 32 bits.

## Complexity

- **Time:** O(26 * n * L) in the worst case (each letter's suffixes are compared against up to 25 other groups, hashing strings of length up to `L`).
- **Space:** O(n * L) for the suffix sets.

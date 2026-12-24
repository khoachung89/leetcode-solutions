# 3999. Minimum Number of String Groups Through Transformations

**Difficulty:** Hard · **Tags:** Hash Table, Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A transformation of a string rotates the characters at even indices among themselves and, independently, those at odd indices. Two strings are equivalent if one transformation turns one into the other. Split the words into the fewest groups in which all pairs are equivalent.

## Idea
Rotations of a cyclic sequence form a group: the identity is a rotation by 0, the inverse of a rotation is a rotation, and two rotations compose into one. So "equivalent" is an equivalence relation, and the fewest groups is simply the number of equivalence classes (words of different lengths are never equivalent).

To name a class, take a canonical form of each part: the lexicographically smallest rotation of the even-index characters and of the odd-index characters. Two words are equivalent exactly when both canonical parts agree, so we count distinct pairs in a hash set. The separator `|` keeps the two parts apart (it also encodes the split point, so lengths are distinguished).

The smallest rotation is found in linear time with the classic two-candidate scan: compare the rotations starting at `i` and `j` character by character; on a mismatch after `k` equal characters, the larger candidate and the `k` starts after it can be skipped.

## Steps
1. For each word, split it into the even-index and odd-index characters.
2. Replace each part by its smallest rotation.
3. Insert `even + "|" + odd` into a set.
4. Return the size of the set.

## Complexity
- **Time:** O(total length), linear per word.
- **Space:** O(total length) for the keys.

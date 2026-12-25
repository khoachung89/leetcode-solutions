# 859. Buddy Strings

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/buddy-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether exactly one swap of two characters at different positions in `s` turns it into `goal`.

## Idea

A swap touches exactly two positions, so compare the strings position by position:

- Different lengths can never match.
- If the strings are already equal, the swap must leave `s` unchanged, which is only possible by swapping two equal letters: some letter has to occur at least twice.
- Otherwise there must be exactly two mismatched positions `i` and `j`, and they must be crossed: `s[i] == goal[j]` and `s[j] == goal[i]`.

## Steps

1. If the lengths differ, return false.
2. If `s == goal`, return whether `s` has a repeated letter.
3. Collect the indices where the strings differ (stop early after three).
4. Return true only for exactly two indices whose letters cross-match.

## Complexity

- **Time:** O(n).
- **Space:** O(1) beyond the at most 26 distinct letters in the set (O(σ) in general).

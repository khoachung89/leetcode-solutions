# 899. Orderly Queue

**Difficulty:** Hard · **Tags:** Math, String, Sorting, Lexicographically Minimal String Rotation · [Problem on LeetCode](https://leetcode.com/problems/orderly-queue/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A move takes one of the first `k` letters of a string and moves it to the end. Using any number of moves, return the lexicographically smallest string that can be reached.

## Idea

The problem looks like a search over states, but it collapses into two cases.

- `k = 1`: the only move sends the first letter to the back, which rotates the string. The reachable strings are exactly its rotations, so take the smallest rotation.
- `k >= 2`: we can swap any two adjacent letters. Rotate until the pair sits at the front as `a b`. Move `b` to the back, then `a`, then rotate the rest of the string around: the pair comes back as `b a` with every other letter in place. Adjacent swaps generate every permutation (that is how bubble sort works), so the sorted string is reachable and obviously the smallest.

## Steps

1. If `k == 1`, try every rotation `s[i:] + s[:i]` and return the smallest.
2. Otherwise return the letters of `s` sorted.

## Complexity

- **Time:** O(n^2) for `k = 1` (n rotations compared in O(n) each); O(n log n) otherwise. A linear minimal-rotation algorithm (Booth's) exists but is not needed for n up to 1000.
- **Space:** O(n).

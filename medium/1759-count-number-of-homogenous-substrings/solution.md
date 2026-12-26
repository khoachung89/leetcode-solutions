# 1759. Count Number of Homogenous Substrings

**Difficulty:** Medium · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-homogenous-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the substrings made of a single repeated character, modulo 10^9 + 7.

## Idea
Any such substring lies inside one maximal run of equal characters. A run of length `L` contains `L * (L + 1) / 2` of them. Equivalently, walking left to right, the number of homogenous substrings that end at position `i` equals the length of the current run so far, so we can just add the run length at each step.

## Steps
1. Keep `run`, the length of the current block of equal characters ending here.
2. For each character, set `run` to `run + 1` if it equals the previous one, otherwise to 1.
3. Add `run` to the total, modulo 10^9 + 7.

## Complexity
- **Time:** O(n).
- **Space:** O(1).

# 4091. Count Magical Substring Pairs II

**Difficulty:** Hard · **Tags:** none listed on LeetCode yet · [Problem on LeetCode](https://leetcode.com/problems/count-magical-substring-pairs-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For every way to cut the string into a left piece ending at `j` and a right piece starting at `j + 1`, count the choices of both pieces' outer ends for which the two pieces have the same number of distinct letters.

## Idea
Fix the cut. The left pieces all end at `j`; as the start moves left, the distinct count only grows, and it steps up exactly at the last occurrences of the letters seen so far. Sorting those (at most 26) last occurrences from right to left, the starts between two neighbours all give the same count `d`, so the number of left pieces with `d` distinct letters is the gap between the `d`-th and `(d+1)`-th last occurrence. The right pieces work the same way with first occurrences. The answer at the cut is the dot product of the two histograms over `d = 1..26`.

## Steps
1. Sweep from the right, keeping the first occurrence of each letter at or after `st` in increasing order (move the current letter to the front). Turn the gaps into `right[st][d]`, the number of right pieces starting at `st` with `d` distinct letters.
2. Sweep from the left, keeping the last occurrence of each letter at or before `j` in decreasing order, and turn the gaps into the left histogram.
3. For every cut `j < n - 1`, add the sum over `d` of `left[d] * right[j + 1][d]`.
4. Use 64-bit arithmetic: the count can reach about `n^3 / 6`.

## Complexity
- **Time:** O(26 n).
- **Space:** O(26 n) for the right histograms.

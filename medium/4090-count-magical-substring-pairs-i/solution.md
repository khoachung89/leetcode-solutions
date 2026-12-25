# 4090. Count Magical Substring Pairs I

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-magical-substring-pairs-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the ways to pick two adjacent non-empty substrings `s[i..j]` and `s[j+1..k]` that contain the same number of distinct letters.

## Idea
Fix the split `j`. The left part is any substring **ending** at `j`, the right part any substring **starting** at `j + 1`, chosen independently. So if `L[j][d]` counts substrings ending at `j` with `d` distinct letters and `R[j+1][d]` counts those starting at `j + 1`, the answer is `Σ_j Σ_d L[j][d]·R[j+1][d]`.

`L[j][·]` is cheap: as the start moves left from `j`, the distinct count rises by one exactly at each letter's last occurrence. Sort the last occurrences (at most 26) in decreasing order `p_1 > p_2 > ...`; starts in `(p_{d+1}, p_d]` give `d` distinct letters, so `L[j][d] = p_d - p_{d+1}` (with `p_{last+1} = -1`). `R` is the same computation on the reversed string.

## Steps
1. For each `j`, update the last occurrence of `s[j]`, sort the occurrences and fill `L[j][d]`.
2. Do the same on the reversed string and reverse the result to get `R[k]`.
3. Sum `L[j][d]·R[j+1][d]` over `j < n - 1` and `d = 1..26` (with a 64-bit accumulator; the result fits in 32 bits).

## Complexity
- **Time:** O(n · 26 log 26).
- **Space:** O(n · 26).

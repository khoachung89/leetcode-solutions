# 13. Roman to Integer

**Difficulty:** Easy · **Tags:** Hash Table, Math, String · [Problem on LeetCode](https://leetcode.com/problems/roman-to-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Convert a valid Roman numeral (value 1 to 3999) into an ordinary integer.

## Idea

Normally Roman symbols are written from largest to smallest and their values are simply added. The only exception is the subtractive form: when a symbol is followed by a **larger** one (`I` before `V`, `X` before `C`, ...), that smaller symbol counts as negative. So each symbol only needs to look at its right neighbour: subtract it if the neighbour is bigger, add it otherwise.

## Steps

1. Map each symbol to its value: `I=1, V=5, X=10, L=50, C=100, D=500, M=1000`.
2. For each position `i`:
   - if there is a next symbol and `value[s[i]] < value[s[i+1]]`, subtract `value[s[i]]`;
   - otherwise add it.
3. Return the total.

Example: `MCMXCIV` → `+1000 −100 +1000 −10 +100 −1 +5 = 1994`.

## Complexity

- **Time:** O(n) for a numeral of length n (at most 15).
- **Space:** O(1), the lookup table has seven entries.

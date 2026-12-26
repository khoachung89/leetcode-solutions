# 1190. Reverse Substrings Between Each Pair of Parentheses

**Difficulty:** Medium · **Tags:** String, Stack, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string holds lowercase letters and balanced parentheses. Reverse the text inside every pair of parentheses, starting from the innermost pairs, and return the letters that remain with all parentheses removed.

## Idea

Reversing every level directly costs O(n^2). Instead, match each parenthesis with its partner using a stack, then read the string with a cursor that has a direction. When the cursor hits a parenthesis, it jumps to the partner and turns around. Text inside one pair is read backwards, text inside two pairs forwards again, and so on, which is exactly the effect of the nested reversals. Each position is visited a constant number of times.

## Steps

1. Scan once with a stack of `(` positions; at every `)` pop its partner and record the pair in both directions.
2. Set `i = 0` and `step = +1`.
3. While `i` is inside the string: if `s[i]` is a parenthesis, set `i` to its partner and flip `step`; otherwise append `s[i]` to the output. Then move `i += step`.
4. Return the collected letters.

## Complexity

- **Time:** O(n): the pairing pass and the walk each touch every position a bounded number of times.
- **Space:** O(n) for the pair table, the stack and the output.

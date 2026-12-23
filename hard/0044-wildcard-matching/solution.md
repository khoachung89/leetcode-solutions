# 44. Wildcard Matching

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Greedy, Recursion · [Problem on LeetCode](https://leetcode.com/problems/wildcard-matching/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a pattern matches a whole string, where `?` in the pattern stands for exactly one character and `*` stands for any run of characters, including none.

## Idea

A dynamic programming table `dp[i][j]` ("does `s[:i]` match `p[:j]`?") solves this in O(m·n) time and memory. A greedy scan does the same job with O(1) memory and is usually much faster.

Walk through `s` and `p` with two pointers. Ordinary characters and `?` must match one-to-one. When we meet a `*`, we first let it match nothing and remember where it was (`star`) and where in `s` it started (`mark`). If we later hit a mismatch, we go back and let that `*` absorb one more character of `s`, then resume right after the star.

Why only the *most recent* star? Once a later `*` has been reached, the part of the pattern before it has already been matched against some prefix of `s`. The later star can absorb any extra characters that an earlier star might have taken, so retrying earlier stars never finds a match the latest one misses.

## Steps

1. `i` walks `s`, `j` walks `p`; `star = -1`, `mark = 0`.
2. While `i < len(s)`:
   - If `p[j]` is `?` or equals `s[i]`: advance both.
   - Else if `p[j]` is `*`: set `star = j`, `mark = i`, advance `j` only.
   - Else if a star was seen: `mark += 1`, `i = mark`, `j = star + 1` (the star eats one more character).
   - Else: return false.
3. `s` is used up; skip any trailing `*` in `p`. Match if and only if `j` reached the end of `p`.

## Complexity

- **Time:** O(m·n) in the worst case (for example many retries on a long string), and close to O(m + n) on typical inputs. m and n are the lengths of `s` and `p`.
- **Space:** O(1).

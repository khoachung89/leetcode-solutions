# 2232. Minimize Result by Adding Parentheses to Expression

**Difficulty:** Medium · **Tags:** String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimize-result-by-adding-parentheses-to-expression/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string has the form `A+B` with two positive integers. Insert one `(` somewhere inside or before `A` and one `)` somewhere inside or after `B`, so that the `+` lies between them. Reading the digits that touch a parenthesis from outside as multiplication, the result should be as small as possible; return the bracketed string (any one if several tie).

## Idea

The left parenthesis splits `A` into an outer prefix `p` (possibly empty) and an inner part `a`; the right one splits `B` into an inner part `b` and an outer suffix `s` (possibly empty). The value is `p * (a + b) * s`, where an empty `p` or `s` counts as 1. The expression has at most 10 characters, so there are at most a few dozen placements: try them all and keep the smallest.

## Steps

1. Find the index `plus` of `+`.
2. For each `i` in `0 .. plus-1` (left parenthesis before index `i`) and each `j` in `plus+2 .. n` (right parenthesis before index `j`):
   - `p = A[:i]` or 1, `a = A[i:]`, `b = expression[plus+1:j]`, `s = expression[j:]` or 1.
   - Compute `p * (a + b) * s` and keep the placement with the smallest value.
3. Build and return the string with the two parentheses inserted.

## Complexity

- **Time:** O(n^3) for n characters (O(n^2) placements, O(n) parsing each); n is at most 10.
- **Space:** O(n).

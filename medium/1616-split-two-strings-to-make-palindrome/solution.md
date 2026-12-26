# 1616. Split Two Strings to Make Palindrome

**Difficulty:** Medium · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/split-two-strings-to-make-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two strings `a` and `b` have the same length. Cut both at the same position (either part may be empty) and glue the front of one to the back of the other, giving `a_front + b_back` or `b_front + a_back`. Can some cut produce a palindrome?

## Idea

Take the case `a_front + b_back`. For the result to be a palindrome, its outer characters must mirror each other: `a[0]` with `b[n-1]`, `a[1]` with `b[n-2]`, and so on. So walk `i` from the left of `a` and `j` from the right of `b` while they match. Matching further is never worse: it only puts more of the work in the already-checked outer shell. When the pointers stop, the cut must fall somewhere inside `[i, j]`, and the leftover middle comes entirely from one string, either `a[i..j]` or `b[i..j]`. The answer is yes if either middle is a palindrome. Run the same check with the roles of `a` and `b` swapped.

## Steps

1. `works(x, y)`: set `i = 0`, `j = n - 1`; while `i < j` and `x[i] == y[j]`, move both inwards.
2. Return true if `x[i..j]` or `y[i..j]` is a palindrome.
3. Answer `works(a, b) or works(b, a)`.

## Complexity

- **Time:** O(n), each check is a constant number of linear scans.
- **Space:** O(1).

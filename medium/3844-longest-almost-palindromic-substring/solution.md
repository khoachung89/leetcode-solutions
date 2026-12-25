# 3844. Longest Almost-Palindromic Substring

**Difficulty:** Medium · **Tags:** Two Pointers, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-almost-palindromic-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the longest substring that turns into a palindrome once exactly one of its characters is deleted.

## Idea
Fix the center of the palindrome that remains after the deletion and expand outwards. At the first mismatch `(l, r)` the deleted character must be `s[l]` or `s[r]`: try both, skipping one of them and expanding again from `(l - 1, r)` or `(l, r + 1)`. The resulting substring spans from just inside the final mismatch on the left to just inside it on the right, and it includes the deleted character.

If the expansion runs off both ends with no mismatch, the whole string is a palindrome; any palindrome of length at least 2 stays a palindrome after deleting its middle character, so the answer is `n`. Since every two-character substring qualifies, the answer is always at least 2.

Deciding the skip only at the first mismatch was checked against a brute force on many random strings.

## Steps
1. For each of the `2n - 1` centers, expand while the ends match.
2. If both ends ran out, return candidate `n`.
3. Otherwise, if `l >= 0`, expand again from `(l - 1, r)`; if `r < n`, expand again from `(l, r + 1)`. Each gives a length `r2 - l2 - 1`.
4. Return the maximum.

## Complexity
- **Time:** O(n^2), each center does at most three linear expansions.
- **Space:** O(1).

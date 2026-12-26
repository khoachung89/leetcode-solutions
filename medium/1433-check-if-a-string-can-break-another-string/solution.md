# 1433. Check If a String Can Break Another String

**Difficulty:** Medium · **Tags:** String, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/check-if-a-string-can-break-another-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two equal-length lowercase strings. Decide whether some rearrangement of one of them is, character by character, never smaller than some rearrangement of the other (either direction counts).

## Idea

If any pairing of the characters lets `a` dominate `b`, then the sorted-against-sorted pairing does too: matching the k-th smallest of `a` with the k-th smallest of `b` is the best possible (an exchange argument: swapping a crossed pair never hurts). So sort both strings and check whether one is pointwise `>=` the other.

With only 26 letters, sorting is a counting sort, and the pointwise test can be done on prefix counts: sorted `a` is pointwise `>=` sorted `b` exactly when, for every letter `c`, `a` has no more characters `<= c` than `b` has.

## Steps

1. Count the letters of both strings.
2. Walk the alphabet keeping prefix counts `p1`, `p2`.
3. If `p1 > p2` at some letter, `s1` cannot dominate; if `p2 > p1`, `s2` cannot.
4. Return true if either string survives the whole walk.

## Complexity

- **Time:** O(n + 26).
- **Space:** O(26).

# 2472. Maximum Number of Non-overlapping Palindrome Substrings

**Difficulty:** Hard · **Tags:** Two Pointers, String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-non-overlapping-palindrome-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose as many non-overlapping substrings as possible such that each is a palindrome of length at least `k`.

## Idea

Two observations turn this into a simple greedy.

1. **Only lengths `k` and `k + 1` matter.** Trim a palindrome of length `>= k + 2` by one character on each side and it stays a palindrome with the same centre; repeat until the length is `k` or `k + 1`. The shorter one lies inside the longer, so it ends no later and never hurts.
2. **Take the piece that ends first.** This is interval scheduling: among compatible choices, the one with the earliest end leaves the most room for the rest.

Scanning start `i` from the left: the earliest possible end is `i + k - 1` (a length-`k` palindrome at `i`). If there is none, the next possible end is `i + k`, reached either by length `k + 1` at `i` or length `k` at `i + 1`; checking length `k + 1` at `i` first and otherwise moving to `i + 1` handles both. After taking a piece, continue right after its end.

## Steps

1. Set `i = 0`, `count = 0`.
2. While `i + k <= n`: if `s[i .. i+k-1]` is a palindrome, count it and jump `i += k`; else if `s[i .. i+k]` is a palindrome, count it and jump `i += k + 1`; else `i += 1`.
3. Return `count`.

## Complexity

- **Time:** O(n * k): each start checks at most two windows of length about `k`.
- **Space:** O(1).

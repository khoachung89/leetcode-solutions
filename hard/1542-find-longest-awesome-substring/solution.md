# 1542. Find Longest Awesome Substring

**Difficulty:** Hard · **Tags:** Hash Table, String, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/find-longest-awesome-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string of decimal digits, return the length of the longest substring whose characters could be reordered into a palindrome.

## Idea

A multiset of characters can form a palindrome exactly when at most one character appears an odd number of times. Only parity matters, so a substring is described by a 10-bit mask (bit `d` set when digit `d` occurs an odd number of times). The mask of `s[j..i)` is `prefix[i] XOR prefix[j]`. So for each end `i` we want the earliest `j` with `prefix[j]` equal to `prefix[i]` (all even) or differing from it in exactly one bit (one odd digit). There are only 1024 masks, so an array remembering the first index of each mask answers this in 11 lookups.

## Steps

1. `first` is an array of 1024 entries set to -1; `first[0] = 0` (the empty prefix).
2. Walk the string keeping the running parity mask; after character `i` (1-based) update `mask ^= 1 << digit`.
3. If `first[mask]` is set, the substring since then has all even counts: candidate `i - first[mask]`. Otherwise record `first[mask] = i`.
4. For each digit `d`, if `first[mask ^ (1 << d)]` is set, candidate `i - first[...]`.
5. Return the best candidate.

## Complexity

- **Time:** O(10 · n).
- **Space:** O(2^10), constant.

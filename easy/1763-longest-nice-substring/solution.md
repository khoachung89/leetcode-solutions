# 1763. Longest Nice Substring

**Difficulty:** Easy · **Tags:** Hash Table, String, Divide and Conquer, Bit Manipulation, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/longest-nice-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A substring is "nice" when every letter it contains shows up in both lowercase and uppercase inside it. Return the longest nice substring, choosing the leftmost one on ties, or the empty string if none exists.

## Idea

Look at the whole string. If some character's other case never appears anywhere in it, that character can never belong to a nice substring, so every answer lies entirely to its left or entirely to its right. Split there and solve both halves recursively. If no such character exists, the whole string is nice.

## Steps

1. Strings shorter than 2 cannot be nice: return `""`.
2. Put the characters of `s` in a set.
3. Find the first character whose swapped case is not in the set. Recurse on the part before it and the part after it, and return the longer result (the left one on a tie, which keeps the earliest answer).
4. If every character has its partner, return `s` itself.

## Complexity

- **Time:** O(k · n), where k ≤ 52 is the number of distinct letters: every split removes at least one letter from the alphabet of each piece, so the recursion is at most k levels deep, and each level does O(n) total work.
- **Space:** O(n) for the recursion and the substrings.

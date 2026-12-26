# 949. Largest Time for Given Digits

**Difficulty:** Medium · **Tags:** Array, String, Backtracking, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/largest-time-for-given-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Arrange four given digits, using each once, into the latest valid 24-hour time `HH:MM`. Return `""` if no arrangement is a valid time.

## Idea

There are only 4! = 24 arrangements, so try all of them. Converting each candidate to minutes since midnight makes "latest" a simple maximum, and avoids the traps of a greedy digit-by-digit choice (for example `[2, 0, 6, 6]`: taking `2` first for the hour leaves no valid minutes, while `06:26` works).

## Steps

1. Loop over distinct indices `i, j, k`; the fourth index is `6 - i - j - k`.
2. Hours are `arr[i]arr[j]`, minutes `arr[k]arr[m]`; keep the candidate if hours < 24 and minutes < 60.
3. Track the largest value of `hours * 60 + minutes`.
4. Format it as `HH:MM` with zero padding, or return `""` if nothing was valid.

## Complexity

- **Time:** O(1), at most 64 index triples.
- **Space:** O(1).

# 2486. Append Characters to String to Make Subsequence

**Difficulty:** Medium · **Tags:** Two Pointers, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the fewest characters to add at the end of `s` so that `t` becomes a subsequence of the result.

## Idea
Whatever we append can only cover a suffix of `t`; the rest, a prefix of `t`, must already appear inside `s` as a subsequence. So we want the longest prefix of `t` that is a subsequence of `s`, and the answer is the length of what remains. The longest such prefix is found greedily: walk through `s` and advance a pointer into `t` each time the characters match. Matching as early as possible never hurts, because it leaves the most of `s` for the following characters.

## Steps
1. Set `j = 0` (next character of `t` to match).
2. For each character of `s`, if it equals `t[j]`, increase `j`.
3. Return `len(t) - j`.

## Complexity
- **Time:** O(len(s) + len(t)).
- **Space:** O(1).

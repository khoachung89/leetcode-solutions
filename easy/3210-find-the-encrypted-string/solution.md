# 3210. Find the Encrypted String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/find-the-encrypted-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Build a new string in which each position holds the character that sits `k` places further along the original string, counting cyclically.

## Idea
Taking the character `k` steps ahead for every position is exactly a left rotation by `k`. Since rotating by the length changes nothing, use `k mod n`, then the answer is the suffix from `k` followed by the prefix before `k`.

## Steps
1. `k = k mod n`.
2. Return `s[k:] + s[:k]`.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the result.

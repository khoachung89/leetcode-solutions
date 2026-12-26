# 1456. Maximum Number of Vowels in a Substring of Given Length

**Difficulty:** Medium · **Tags:** String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all substrings of length exactly `k`, find the largest number of vowels (`a`, `e`, `i`, `o`, `u`) any of them holds.

## Idea

Recounting each window costs O(k) and gives O(n·k) overall. Two neighbouring windows share all but two characters: one leaves on the left, one enters on the right. So keep a running vowel count and adjust it by at most one per step.

## Steps

1. Count the vowels in the first `k` characters; that is the first answer.
2. For each `i` from `k` to `n - 1`, add one if `s[i]` is a vowel and subtract one if `s[i - k]` is a vowel.
3. Track the largest count seen (it can stop early at `k`, but that is optional).

## Complexity

- **Time:** O(n), each character enters and leaves the window once.
- **Space:** O(1).

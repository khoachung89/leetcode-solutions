# 2957. Remove Adjacent Almost-Equal Characters

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/remove-adjacent-almost-equal-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Change as few characters as possible so that no two adjacent characters are equal or consecutive in the alphabet.

## Idea

Scan left to right. When `word[i]` is almost equal to `word[i - 1]`, one of them must change; changing `word[i]` is never worse, because the new letter can be chosen far from both its neighbours (26 letters leave plenty of room). That single change also repairs the pair `(i, i + 1)`, so we can skip ahead by two. A run of `L` characters in which every neighbour pair is bad therefore costs `floor(L / 2)` changes, which is also a lower bound: such a run has `L - 1` bad pairs and one change touches at most two of them.

## Steps

1. Start at `i = 1`, `changes = 0`.
2. If `|word[i] - word[i - 1]| <= 1`, count a change and move to `i + 2`; otherwise move to `i + 1`.
3. Return `changes`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

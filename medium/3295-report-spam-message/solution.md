# 3295. Report Spam Message

**Difficulty:** Medium · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/report-spam-message/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A message (a list of words) is spam when at least two of its words, counted with repeats, appear exactly in the banned list. Decide whether it is spam.

## Idea

Put the banned words into a hash set so each lookup is O(1) on average, then count matching message words and stop as soon as the count hits two. Duplicates in the banned list do not matter, but duplicates in the message each count.

## Steps

1. Build a set from `bannedWords`.
2. Walk through `message`; for each word in the set, increase the counter.
3. Return `true` as soon as the counter reaches 2, else `false` at the end.

## Complexity

- **Time:** O(total length of all words).
- **Space:** O(total length of the banned words).

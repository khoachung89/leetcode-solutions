# 383. Ransom Note

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/ransom-note/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether one lowercase string can be spelled out using letters cut from another string, where each letter of the source can be used at most once.

## Idea

Order does not matter, only how many of each letter are available. Count the letters of the source, then spend them while reading the note. If any letter count drops below zero, the source ran out of that letter.

## Steps

1. If the note is longer than the source, return false right away.
2. Build a count array of 26 slots from the source string.
3. For each letter of the note, decrement its slot; if it becomes negative, return false.
4. If the whole note is spent, return true.

## Complexity

- **Time:** O(m + n) for the two strings.
- **Space:** O(1), a fixed array of 26 counters.

# 4148. Total Character Score

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/total-character-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Some letters are listed together with a cap. Each listed letter earns one point per occurrence in the word, but never more points than its cap; other letters earn nothing. Return the total.

## Idea

Which occurrences score does not matter, only how many: a listed letter contributes `min(occurrences, cap)`. Count the letters of the word once and sum that minimum over the listed letters.

## Steps

1. Count each letter of `word`.
2. For each `chars[i]`, add `min(count[chars[i]], limits[i])`.

## Complexity

- **Time:** O(|word| + |chars|).
- **Space:** O(1) (26 counters).

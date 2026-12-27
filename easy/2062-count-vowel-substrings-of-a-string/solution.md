# 2062. Count Vowel Substrings of a String

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/count-vowel-substrings-of-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the substrings that consist only of vowels and contain each of the five vowels `a`, `e`, `i`, `o`, `u` at least once.

## Idea

The input is short, so trying every start and extending while the letters are vowels (O(n²)) already works. A neater O(n) view: fix the end `i` of the substring. A start `s` is valid when no consonant lies in `s..i` (so `s > lastConsonant`) and every vowel occurs in `s..i` (so `s <= min(last index of each vowel)`). The number of valid starts is therefore `min(last vowel indices) - lastConsonant`, or 0 if that is negative. Summing this over all ends gives the answer.

## Steps

1. Keep `last[v]` = latest index of vowel `v` (initially -1) and `lastConsonant` = latest consonant index (initially -1).
2. For each index `i`: if `word[i]` is a consonant, set `lastConsonant = i`.
3. Otherwise set `last[word[i]] = i` and add `max(0, min(last) - lastConsonant)` to the total.
4. Return the total.

## Complexity

- **Time:** O(n), with a constant 5-way minimum per character.
- **Space:** O(1).

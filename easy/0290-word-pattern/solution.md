# 290. Word Pattern

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/word-pattern/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a space-separated sentence follows a letter pattern: each pattern letter must stand for one word, and different letters must stand for different words.

## Idea

"Follows the pattern" means there is a **bijection** between letters and words. One map from letter to word catches a letter that is used for two different words, but not two letters that share the same word (`"ab"` against `"dog dog"`). So keep two maps, one in each direction, and reject as soon as either disagrees. A length mismatch is an immediate `false`.

## Steps

1. Split the sentence into words; if the count differs from the pattern length, return `false`.
2. Walk letters and words together. For each pair `(ch, word)`:
   - if `ch` is already mapped to another word, return `false`;
   - if `word` is already mapped to another letter, return `false`;
   - otherwise record both directions.
3. Return `true`.

## Complexity

- **Time:** O(n + L), where n is the pattern length and L the sentence length (splitting and hashing the words).
- **Space:** O(n + L) for the maps.

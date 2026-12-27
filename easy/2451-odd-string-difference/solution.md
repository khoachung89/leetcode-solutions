# 2451. Odd String Difference

**Difficulty:** Easy · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/odd-string-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All words have the same length. Describe each word by the list of gaps between neighbouring letters (as positions in the alphabet). Every word shares the same gap list except exactly one; return that one.

## Idea

The gap list is a perfect fingerprint. Turn it into a hashable key and group the words by key: one group holds all words but one, the other group holds the odd word alone.

## Steps

1. For each word build the tuple of `word[i+1] - word[i]`.
2. Group words in a hash map keyed by that tuple.
3. Return the only word whose group has size 1.

## Complexity

- **Time:** O(m * n) for m words of length n.
- **Space:** O(m * n) for the keys.

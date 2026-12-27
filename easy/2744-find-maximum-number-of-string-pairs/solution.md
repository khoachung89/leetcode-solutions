# 2744. Find Maximum Number of String Pairs

**Difficulty:** Easy · **Tags:** Array, Hash Table, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-maximum-number-of-string-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct two-letter words, pair a word with another word that is its reversal; each word can be in at most one pair. Return how many pairs can be formed.

## Idea

Because the words are distinct, a word's reversal is a single other word, so pairs never compete: the answer is simply the number of words whose reversal appears earlier in the list. A word like `"zz"` is its own reversal, but it cannot be paired with itself, and checking the set *before* inserting the current word takes care of that.

## Steps

1. Keep a set of words seen so far and a counter.
2. For each word, if its reversal is in the set, count a pair.
3. Add the word to the set.

## Complexity

- **Time:** O(n), each word has two letters.
- **Space:** O(n) for the set.

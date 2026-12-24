# 1178. Number of Valid Words for Each Puzzle

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Bit Manipulation, Trie · [Problem on LeetCode](https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A puzzle is a string of 7 distinct letters. A word fits a puzzle when it contains the puzzle's first letter and uses no letter outside the puzzle. For each puzzle, count the words that fit it.

## Idea

Fitting depends only on which letters a word uses, so each word becomes a 26-bit mask and the words are counted per mask in a hash map. Comparing every word with every puzzle would cost words × puzzles, which is far too much at the given sizes.

Turn the question around: a fitting word's mask is a subset of the puzzle's 7 letters that includes the first letter. There are only 2^6 = 64 such subsets, so for each puzzle enumerate them and add up their counts. Subsets of a mask are listed with the classic step `sub = (sub - 1) & rest`, which walks through every subset of `rest` down to 0.

Words with more than 7 distinct letters can never fit and are skipped while counting.

## Steps

1. For each word compute its letter mask; if it has at most 7 bits, increment `count[mask]`.
2. For each puzzle, let `first` be the bit of its first letter and `rest` the mask of the other letters (without `first`).
3. Enumerate every subset `sub` of `rest` (including the empty one) and add `count[sub | first]`.
4. Collect the totals.

## Complexity

- **Time:** O(total length of the words + 64 · number of puzzles).
- **Space:** O(number of words) for the mask counts.

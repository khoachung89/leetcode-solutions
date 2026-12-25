# 3799. Word Squares II

**Difficulty:** Medium · **Tags:** Array, String, Backtracking, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/word-squares-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
From a list of distinct four-letter words, pick four different words to frame a 4 x 4 square: one along the top, one down the left side, one down the right side and one along the bottom, so that the four corners agree. Return every such frame as `[top, left, right, bottom]`, sorted lexicographically.

## Idea
The frame only constrains the corners:
- top-left: `top[0] == left[0]`
- top-right: `top[3] == right[0]`
- bottom-left: `bottom[0] == left[3]`
- bottom-right: `bottom[3] == right[3]`

The list is tiny (at most 15 words in LeetCode's limits), so trying every ordered choice of four distinct words, at most 15 * 14 * 13 * 12 = 32760 tuples, is fast. Two small tricks keep it clean:
- check each corner as soon as its two words are chosen, skipping hopeless branches early;
- sort the words first and loop in that order; the tuples then come out already in lexicographic order of `(top, left, right, bottom)`, so no final sort is needed.

## Steps
1. Sort the words (ordinal order).
2. Four nested loops over distinct indexes for top, left, right, bottom, pruning with the top-left and top-right corners before the last loop.
3. Keep tuples whose bottom corners match too.

## Complexity
- **Time:** O(n^4) in the worst case with `n <= 15`.
- **Space:** O(1) besides the output.

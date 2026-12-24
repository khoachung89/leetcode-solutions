# 1255. Maximum Score Words Formed by Letters

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Dynamic Programming, Backtracking, Bit Manipulation, Counting, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-words-formed-by-letters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each letter has a score, and we hold a bag of letter tiles (with repeats). Choose a set of the given words, each used at most once, that can all be spelled together from the tiles, maximising the total score of their letters.

## Idea

There are at most 14 words, so trying every subset is affordable. Backtracking walks the words in order and for each one either skips it or, if its letters still fit in the remaining tiles, takes it, subtracting its letter counts and adding them back afterwards. A branch stops as soon as a word does not fit, which prunes many subsets.

## Steps

1. Count the available tiles per letter and precompute each word's letter counts and score.
2. `dfs(i)` returns the best score using words `i..end`: the max of skipping word `i` and, if it fits, `score(i) + dfs(i + 1)` with its letters removed.
3. Restore the counts after the "take" branch and return `dfs(0)`.

## Complexity

- **Time:** O(2^w * 26) for w words, plus O(total letters) to precompute.
- **Space:** O(w * 26) for the counts and O(w) recursion depth.

# 3838. Weighted Word Mapping

**Difficulty:** Easy · **Tags:** Array, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/weighted-word-mapping/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each letter has a weight. A word's weight is the sum of its letters' weights; reduce it modulo 26 and turn the remainder into a letter counted backwards from `z` (0 is `z`, 25 is `a`). Join the letters of all words.

## Idea
Pure simulation. The only thing to get right is the backwards mapping: remainder `r` becomes the character with code `'z' - r`.

## Steps
1. For each word, add up the weights of its letters.
2. Append `chr(ord('z') - total % 26)`.
3. Return the joined string.

## Complexity
- **Time:** O(total length of all words).
- **Space:** O(number of words) for the answer.

# 1078. Occurrences After Bigram

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/occurrences-after-bigram/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a sentence and two words, list (in order) every word that directly follows an occurrence of the pair "first second".

## Idea

Split the text into words and look at every run of three consecutive words. Whenever the first two equal the given pair, the third one belongs in the answer. Overlapping matches are fine because each window is checked independently.

## Steps

1. Split the text on spaces into `words`.
2. For each `i` from `0` to `len(words) - 3`, if `words[i] == first` and `words[i + 1] == second`, append `words[i + 2]`.
3. Return the collected list.

## Complexity

- **Time:** O(n) in the length of the text (splitting plus one pass).
- **Space:** O(n) for the list of words.

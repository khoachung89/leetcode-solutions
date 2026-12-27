# 2047. Number of Valid Words in a Sentence

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/number-of-valid-words-in-a-sentence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sentence holds tokens separated by one or more spaces; tokens use lowercase letters, digits, hyphens and the marks `!`, `.` and `,`. Count the tokens that qualify as words: no digits, at most one hyphen and only between two lowercase letters, and at most one punctuation mark, which must be the last character.

## Idea

Each rule is local, so one left-to-right scan of a token checks them all: reject on a digit; on a hyphen, count it and look at its two neighbours (it cannot be first or last); on a punctuation mark, require it to be the last position. "At most one punctuation mark" follows automatically, because only the last character may be one.

## Steps

1. Split the sentence on spaces and ignore empty pieces.
2. For each token scan its characters:
   - digit: invalid;
   - `-`: invalid if it is the second hyphen, at either end, or not between two lowercase letters;
   - `!`, `.`, `,`: invalid unless it is the last character.
3. Count the tokens that pass.

## Complexity

- **Time:** O(n) over the sentence.
- **Space:** O(n) for the tokens.

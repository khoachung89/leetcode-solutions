# 58. Length of Last Word

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/length-of-last-word/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string holds words separated by spaces, possibly with extra spaces at either end or between words. Return how many characters the final word has.

## Idea

Only the end of the string matters, so read it backwards. First step over any spaces at the end, then count characters until the next space or the start of the string. Splitting the string into words also works, but it builds every word just to look at the last one.

## Steps

1. Start `i` at the last index.
2. Move `i` left while `s[i]` is a space.
3. Move `i` left while `s[i]` is not a space, counting each step.
4. Return the count.

## Complexity

- **Time:** O(n) in the worst case (one long word), but only the tail of the string is read.
- **Space:** O(1).

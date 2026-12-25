# 2414. Length of the Longest Alphabetical Continuous Substring

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/length-of-the-longest-alphabetical-continuous-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a lowercase string, find the longest block of adjacent characters in which each letter is exactly the alphabet's next letter after the one before it (like `"cde"`), and return its length.

## Idea

Such a block can only grow by one rule: the next character is the previous character plus one. So walk the string once, keep the length of the block ending at the current position, and reset it to 1 whenever the rule breaks. Note that `"za"` does not continue, since nothing comes after `z`; comparing character codes handles that automatically.

## Steps

1. Set `run = best = 1`.
2. For each index `i >= 1`: if `s[i]` is `s[i-1] + 1` in character code, increase `run`; otherwise set `run = 1`.
3. Update `best = max(best, run)`.
4. Return `best`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

# 2937. Make Three Strings Equal

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/make-three-strings-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may repeatedly delete the last character of any of three strings, as long as that string keeps at least one character. Return the fewest deletions that make all three strings equal, or `-1` if they never can be.

## Idea

Deleting from the right only ever leaves a prefix of the original string. So the three strings can only become equal on a prefix that all three share, and the cheapest choice is the longest such prefix. If even the first characters differ, the only common prefix is empty, which is not allowed.

## Steps

1. Walk `k` forward while all three strings have the same character at `k`.
2. If `k == 0`, return `-1`.
3. Otherwise return `len(s1) + len(s2) + len(s3) - 3k`.

## Complexity

- **Time:** O(min length).
- **Space:** O(1).

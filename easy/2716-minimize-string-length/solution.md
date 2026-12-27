# 2716. Minimize String Length

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/minimize-string-length/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
You may repeatedly pick a character and delete the nearest other copy of it on the left or on the right. Return the shortest length the string can reach.

## Idea
The operation always needs two copies of the same letter and removes one of them. So the last copy of any letter can never be deleted, while every extra copy can be (it always has a twin to pair with). The final length is simply the number of distinct letters.

## Steps
1. Put the characters in a set.
2. Return its size.

## Complexity
- **Time:** O(n).
- **Space:** O(1): at most 26 letters.

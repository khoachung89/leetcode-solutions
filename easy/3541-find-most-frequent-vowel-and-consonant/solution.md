# 3541. Find Most Frequent Vowel and Consonant

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For a lowercase string, take the highest count reached by any vowel and the highest count reached by any consonant (0 when there is none of that kind) and return their sum.

## Idea

Count every letter once, then split the 26 counts into the five vowels and the other 21 letters and take the maximum of each group.

## Steps

1. Count the letters in an array of 26.
2. For each letter, update the vowel maximum if it is one of `a e i o u`, otherwise the consonant maximum.
3. Return the sum of the two maxima.

## Complexity

- **Time:** O(n + 26).
- **Space:** O(26).

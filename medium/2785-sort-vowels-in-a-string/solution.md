# 2785. Sort Vowels in a String

**Difficulty:** Medium · **Tags:** String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sort-vowels-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange only the vowels of a string (both cases) so that, read left to right, they appear in increasing character-code order, while every consonant stays where it was.

## Idea

The positions that hold vowels never change; only which vowel sits in each of them does. So pull the vowels out, sort them, and pour them back into those same positions from left to right. Sorting by character code puts every uppercase vowel before every lowercase one, which is exactly what the order by ASCII value requires.

## Steps

1. Collect the vowels of `s` in a list and sort it by character code.
2. Walk through `s`; at each vowel position write the next vowel from the sorted list.
3. Join the characters back into a string.

## Complexity

- **Time:** O(n log n) for the sort (a 10-bucket counting sort would make it O(n)).
- **Space:** O(n) for the character array and the vowel list.

# 2309. Greatest English Letter in Upper and Lower Case

**Difficulty:** Easy · **Tags:** Hash Table, String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the letters that appear in a string both as uppercase and as lowercase, return the latest one in the alphabet, written in uppercase. Return an empty string if there is none.

## Idea

Put every character of the string in a set. Then walk the alphabet from `Z` down to `A`; the first letter whose uppercase and lowercase forms are both in the set is the answer, because scanning from the top means the first hit is the greatest.

## Steps

1. Build a set of the characters of `s`.
2. For `c` from `'Z'` down to `'A'`: if both `c` and its lowercase are in the set, return `c`.
3. Return `""`.

## Complexity

- **Time:** O(n + 26).
- **Space:** O(1), the set holds at most 52 letters.

# 3889. Mirror Frequency Distance

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/mirror-frequency-distance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Letters pair up from the two ends of the alphabet (`a` with `z`, `b` with `y`, ...) and digits from the two ends of `0..9` (`0` with `9`, ...). For each such pair, take the absolute difference of how often its two characters occur in the string, and add these up, counting each pair once.

## Idea

There are only 13 letter pairs and 5 digit pairs, and each pair has a different "first half" character (`a..m`, `0..4`). Count every character once, then sum `|count(c) - count(mirror(c))|` over the first half of each set. Pairs that never occur contribute 0, so it does not matter that the statement only looks at characters present in the string.

## Steps

1. Count the frequency of each character.
2. For `i` in `0..12`, add `|freq['a' + i] - freq['z' - i]|`.
3. For `i` in `0..4`, add `|freq['0' + i] - freq['9' - i]|`.

## Complexity

- **Time:** O(n).
- **Space:** O(1), a fixed table of counts.

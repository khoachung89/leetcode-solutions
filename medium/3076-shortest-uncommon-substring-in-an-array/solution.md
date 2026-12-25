# 3076. Shortest Uncommon Substring in an Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Trie · [Problem on LeetCode](https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every string in the list, find its shortest substring that occurs in no other string of the list; among equally short ones take the alphabetically smallest. If there is none, the answer for that string is the empty string.

## Idea

The strings are short (at most 20 characters, at most 100 strings), so each has at most 210 substrings. Count, for every substring, how many **different strings** contain it: put each string's substrings in a set first so repeats inside one string count once. A substring of `arr[i]` is "uncommon" exactly when its count is 1. Then scan the substrings of `arr[i]` by increasing length and keep the smallest uncommon one of the first length that has any.

Two equal strings in the list give every substring a count of at least 2, so both answers are empty, which the counting handles for free.

## Steps

1. For each string, build the set of its substrings and add 1 to each one's counter in a hash map.
2. For each string, try lengths 1, 2, ...; collect the substrings of that length with count 1 and keep the smallest.
3. Stop at the first length that gives a candidate; otherwise the answer is `""`.

## Complexity

- **Time:** O(n · L^3) with `L ≤ 20`: about `L^2` substrings per string, each built and hashed in O(L).
- **Space:** O(n · L^3) characters for the map in the worst case.

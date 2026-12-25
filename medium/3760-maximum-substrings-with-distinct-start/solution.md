# 3760. Maximum Substrings With Distinct Start

**Difficulty:** Medium · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/maximum-substrings-with-distinct-start/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the string into as many pieces as possible so that no two pieces start with the same character, and return that number of pieces.

## Idea

A piece starting with some character needs that character to be present, so there can be at most as many pieces as distinct characters. That bound is always reachable: start a new piece at the first occurrence of every character. Those first occurrences are all different characters, and the first piece starts at index 0, which is the first occurrence of `s[0]`.

## Steps

1. Return the number of distinct characters of `s`.

## Complexity

- **Time:** O(n)
- **Space:** O(1), at most 26 letters

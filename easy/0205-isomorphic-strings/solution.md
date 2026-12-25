# 205. Isomorphic Strings

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/isomorphic-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two strings of the same length are given. Decide whether one can be turned into the other by renaming characters: every occurrence of a character is replaced by the same character, and two different characters never get the same new name.

## Idea

The renaming is a one-to-one correspondence between the characters of `s` and the characters of `t`. Checking only `s -> t` is not enough: `"ab"` and `"aa"` map consistently from left to right (`a -> a`, `b -> a`), but two characters share a target. So keep a map in each direction and make sure every aligned pair `(s[i], t[i])` agrees with both maps (adding the pair the first time a character is seen).

## Steps

1. Create `sToT` and `tToS`.
2. For each position `i` with `a = s[i]`, `b = t[i]`:
   - if `a` already maps to something other than `b`, return false;
   - if `b` is already claimed by something other than `a`, return false;
   - otherwise record `a -> b` and `b -> a`.
3. Return true.

## Complexity

- **Time:** O(n).
- **Space:** O(k), where k is the number of distinct characters (bounded by the character set).

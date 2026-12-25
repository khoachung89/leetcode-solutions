# 953. Verifying an Alien Dictionary

**Difficulty:** Easy · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/verifying-an-alien-dictionary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An alien language uses the lowercase letters in a different order, given as a 26-letter string. Decide whether a list of words is sorted lexicographically under that order.

## Idea

A list is sorted exactly when every adjacent pair is in order, so only neighbours need comparing. Map each letter to its rank, then compare a pair the usual dictionary way: the first position where the words differ decides; if one word is a prefix of the other, the shorter one must come first.

## Steps

1. Build `rank[letter]` from the order string.
2. For each adjacent pair `(a, b)`, find the first index where they differ.
3. If found, fail when `rank[a[i]] > rank[b[i]]`.
4. If not found, fail when `a` is longer than `b`.
5. Return true if no pair failed.

## Complexity

- **Time:** O(C), where C is the total number of characters.
- **Space:** O(1), the rank table has 26 entries.

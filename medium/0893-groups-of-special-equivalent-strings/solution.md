# 893. Groups of Special-Equivalent Strings

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/groups-of-special-equivalent-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A move swaps two letters whose positions are both even or both odd. Two words are equivalent if moves can turn one into the other. Count how many equivalence groups a list of equal-length words forms.

## Idea

A move never carries a letter from an even position to an odd one, so the multiset of letters at even positions and the multiset at odd positions never change. Conversely, any rearrangement inside the even positions (and inside the odd ones) can be reached with swaps. So two words are equivalent exactly when these two multisets match. Turn each word into a canonical key, for example the sorted even letters followed by a separator and the sorted odd letters, and count distinct keys.

## Steps

1. For each word, split its letters by index parity and sort each half.
2. Join them into a key such as `even + "|" + odd` and add it to a set.
3. Return the size of the set.

## Complexity

- **Time:** O(n * L log L), where n is the number of words and L their length (counting letters instead of sorting would make it O(n * L)).
- **Space:** O(n * L) for the keys.

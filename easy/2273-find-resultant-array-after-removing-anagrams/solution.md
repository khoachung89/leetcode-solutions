# 2273. Find Resultant Array After Removing Anagrams

**Difficulty:** Easy · **Tags:** Array, Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly delete any word that is an anagram of the word right before it, until no such neighbour pair remains, and return what is left.

## Idea

The order of deletions does not matter. A run of consecutive mutual anagrams always collapses to its first word, because anagram-ness is transitive: deleting a word makes its successor the neighbour of its predecessor, and they are anagrams of each other too. So a single left-to-right pass suffices: keep a word unless it is an anagram of the last word we kept. Two words are anagrams exactly when their sorted letters are equal, so the sorted string is a handy key.

## Steps

1. Walk the words, computing `key = sorted letters` for each.
2. If `key` differs from the key of the last kept word, keep the word and remember its key.
3. Return the kept words.

## Complexity

- **Time:** O(n · L log L) for `n` words of length at most `L` (a 26-letter count would make it O(n · L)).
- **Space:** O(L) besides the output.

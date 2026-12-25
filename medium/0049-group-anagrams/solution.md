# 49. Group Anagrams

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/group-anagrams/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split a list of lowercase words into groups so that the words in each group are rearrangements of the same letters. The groups, and the words inside them, may come in any order.

## Idea

Two words are anagrams exactly when they contain the same letters the same number of times. Give every word a *canonical key* that is identical for all its anagrams, and group words with a hash map from key to list.

The simplest key is the word with its letters sorted: `"eat"`, `"tea"` and `"ate"` all become `"aet"`. Another key is the 26 letter counts (for example joined as a string), which avoids the sort and costs O(k) per word instead of O(k log k).

## Steps

1. Create a map from key to a list of words.
2. For each word, compute its key by sorting its characters, and append the word to that key's list.
3. Return the map's lists.

Empty strings work naturally: they all get the key `""` and land in one group.

## Complexity

- **Time:** O(n · k log k) for n words of length up to k (sorting each word). With the letter-count key it is O(n · k).
- **Space:** O(n · k) for the keys and the groups.

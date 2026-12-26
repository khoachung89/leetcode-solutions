# 820. Short Encoding of Words

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Trie · [Problem on LeetCode](https://leetcode.com/problems/short-encoding-of-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pack all the words into one reference string in which each word can be read starting at some index and running up to the next `#`. Return the length of the shortest such string.

## Idea

Every word must end right before a `#`, so a word can share space with another word only by being a **suffix** of it: `me` is read from inside `time#`. Words that are not a suffix of any other word each need their own segment `word#`, and these segments are enough because every other word hides at the end of one of them.

So the answer is the sum of `len(word) + 1` over the words that are not a proper suffix of another word (duplicates counted once). A hash set finds them: start with all words and delete every proper suffix of every word. A trie of reversed words gives the same result (count the leaves at their depth + 1).

## Steps

1. Put all words in a set (this also removes duplicates).
2. For every word, remove each of its proper suffixes `word[k:]`, `k >= 1`, from the set.
3. Return the sum of `len(word) + 1` over the words left.

## Complexity

- **Time:** O(sum of len(w)^2): each word produces O(len) suffixes of O(len) characters to hash. Words are at most 7 letters, so this is effectively linear.
- **Space:** O(sum of len(w)) for the set.

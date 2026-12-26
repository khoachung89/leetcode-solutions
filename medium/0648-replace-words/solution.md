# 648. Replace Words

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Trie · [Problem on LeetCode](https://leetcode.com/problems/replace-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of root words and a sentence of lowercase words separated by single spaces, replace every word that starts with some root by the shortest such root, and return the new sentence.

## Idea

For each word we need the shortest dictionary entry that is a prefix of it. A trie built from the roots answers this in one walk: follow the word's letters down the trie and stop at the first node that marks the end of a root. If the walk falls off the trie first, no root fits and the word stays.

(A hash set of roots also works: test the prefixes of length 1, 2, ... in order. That costs O(L²) per word for slicing and hashing, while the trie is O(L).)

## Steps

1. Insert every root into a trie and mark its final node.
2. For each word, walk the trie letter by letter. At the first marked node, replace the word by the prefix read so far. If a letter is missing, keep the word.
3. Join the words with single spaces.

## Complexity

- **Time:** O(D + S), where D is the total length of the roots and S the length of the sentence.
- **Space:** O(D) for the trie, plus O(S) for the output.

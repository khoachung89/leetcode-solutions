# 336. Palindrome Pairs

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Trie, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/palindrome-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of distinct words, return every ordered pair of different indices `[i, j]` such that `words[i] + words[j]` reads the same forwards and backwards. The pairs may be returned in any order.

## Idea

Trying every pair costs O(n² · k). Instead, for each word `w`, split it at every position into `prefix + suffix` and ask which partner could complete it:

- If `prefix` is a palindrome and some word equals `reverse(suffix)`, then `reverse(suffix) + prefix + suffix` is a palindrome: the pair is `[that word, w]`.
- If `suffix` is a palindrome and some word equals `reverse(prefix)`, then `prefix + suffix + reverse(prefix)` is a palindrome: the pair is `[w, that word]`.

A hash map from **reversed** word to index answers "is there a word equal to reverse(x)?" with one lookup of `x`. The empty word is handled naturally (cut 0 or cut at the end). To avoid reporting the same pair twice when two words are exact reverses, the second check skips the cut at the very end of `w`; that pair is found from the partner word at cut 0.

## Steps

1. Map `reverse(words[i]) -> i`.
2. For each word `w` at index `i` and each cut `0..len(w)`:
   1. If `w[:cut]` is a palindrome and `w[cut:]` is in the map at `j != i`, add `[j, i]`.
   2. If `cut < len(w)`, `w[cut:]` is a palindrome and `w[:cut]` is in the map at `j != i`, add `[i, j]`.
3. Return the pairs.

## Complexity

- **Time:** O(n · k²), n words of length up to k: k + 1 cuts, each with O(k) palindrome checks and hashing.
- **Space:** O(n · k) for the map (plus the output).

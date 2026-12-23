# 745. Prefix and Suffix Search

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Design, Trie · [Problem on LeetCode](https://leetcode.com/problems/prefix-and-suffix-search/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a `WordFilter` built from a list of words. Its query `f(pref, suff)` returns the largest index of a word that starts with `pref` and ends with `suff`, or -1 if there is none.

## Idea

Words are at most 7 letters long, so each word has at most 8 prefixes and 8 suffixes (counting the empty ones), only 64 pairs. Precompute every pair as a key `prefix + "#" + suffix` and map it to the word's index. Inserting words in order lets a later word overwrite an earlier one, so each key ends up with the largest index. A query is then a single lookup. The `#` separator keeps different splits apart (`"ab" + "c"` vs `"a" + "bc"`).

A trie over strings `suffix + "#" + word` is the classic alternative with the same idea; the hash map is shorter and just as fast for these limits.

## Steps

1. Constructor: for each word `w` at index `i`, for every prefix length `p` and suffix start `s`, set `index[w[:p] + "#" + w[s:]] = i`.
2. `f(pref, suff)`: return `index.get(pref + "#" + suff, -1)`.

## Complexity

- **Time:** O(N * L^3) to build (L^2 keys of length up to 2L per word, L <= 7); O(L) per query to build and hash the key.
- **Space:** O(N * L^3) for the keys.

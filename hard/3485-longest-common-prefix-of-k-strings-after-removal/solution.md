# 3485. Longest Common Prefix of K Strings After Removal

**Difficulty:** Hard · **Tags:** Array, String, Trie · [Problem on LeetCode](https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each word, remove it from the list and find the longest prefix shared by some `k` of the remaining words (0 if fewer than `k` remain or nothing is shared). Return the answer for every word.

## Idea

Put all words in a trie and count how many words pass through each node. A prefix of length `L` is shared by `k` words exactly when a node at depth `L` has count `>= k`. Let `strong[L]` count such nodes. Removing word `w` lowers the count by one only on `w`'s own path, so depth `L` is still usable if `strong[L]` minus one (when `w`'s node at depth `L` has count exactly `k`) is positive. Let `best` be the deepest depth with a strong node: if `best` is deeper than `w`, `w` cannot touch it and the answer is `best`. Otherwise walk `w`'s path; usable depths form a prefix (an ancestor of a strong node is strong), so stop at the first unusable depth.

## Steps

1. Insert every word into the trie, counting passes per node and recording depths.
2. Fill `strong[L]` and find `best`.
3. For each word: if `best > len(w)`, answer `best`; otherwise walk its path and keep the last depth `L` with `strong[L] - [count == k] > 0`.

## Complexity

- **Time:** O(S), where `S` is the total length of the words.
- **Space:** O(S) for the trie.

# 3045. Count Prefix and Suffix Pairs II

**Difficulty:** Hard · **Tags:** Array, String, Trie, Rolling Hash, String Matching, Hash Function, Z Algorithm · [Problem on LeetCode](https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same count as 3042 (pairs `i < j` where `words[i]` is both a prefix and a suffix of `words[j]`), but with up to 10^5 words, so comparing every pair is too slow.

## Idea

A word `p` of length `m` is a prefix and a suffix of `w` exactly when, for every `k < m`, `p[k] == w[k]` and `p[m-1-k] == w[len(w)-1-k]`. Pair the characters up: write each word as the sequence of pairs `(w[k], w[len-1-k])`. Then `p` is a prefix-and-suffix of `w` if and only if `p`'s pair sequence is a **prefix** of `w`'s pair sequence (the pairs of `p` already encode its own reversed reading). Insert words into a trie over these pairs, left to right; while inserting `w`, every node on its path where earlier words ended is one valid pair per such word.

## Steps

1. Start an empty trie whose nodes count how many words end there.
2. For each word `w`, walk/create the path of keys `(w[k], w[n-1-k])` for `k = 0..n-1`, adding the end count of every node passed (earlier words only, since `w` is counted after the walk).
3. Increment the end count at `w`'s last node.
4. The sum can exceed 2^31: use a 64-bit result.

## Complexity

- **Time:** O(total length of all words).
- **Space:** O(total length) for the trie.

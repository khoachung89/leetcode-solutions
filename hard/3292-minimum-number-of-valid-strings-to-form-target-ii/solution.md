# 3292. Minimum Number of Valid Strings to Form Target II

**Difficulty:** Hard · **Tags:** Array, String, Binary Search, Dynamic Programming, Greedy, Segment Tree, Rolling Hash, String Matching, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string counts as valid if it is a prefix of at least one of the given words. Split `target` into the fewest valid pieces, or return `-1` if it cannot be done.

## Idea

Two facts make this easy. First, if a word prefix of length `L` matches `target` at position `i`, then every shorter prefix of the same word matches there too. So from position `i` we can jump to *any* position in `i+1 .. i+reach[i]`, where `reach[i]` is the longest word prefix that starts at `i`. Second, with interval-shaped jumps the problem is exactly Jump Game II: the greedy that extends the farthest reachable point level by level gives the fewest pieces.

To get `reach[i]` for every `i`, run the Z-function on `word + "#" + target` for each word: the Z-value at target position `i` is the length of the longest common prefix of the word and `target[i..]`. Take the maximum over all words.

Compared with part I the target is ten times longer, which rules out a DP that tries every piece length at every position (O(n²)) or a trie walk from every start. The Z-function keeps each word's scan linear in `len(word) + n`.

## Steps

1. For each word, build `s = word + '#' + target`, compute its Z-array, and update `reach[i] = max(reach[i], z[len(word) + 1 + i])`.
2. Greedy jumps: keep `end` (the edge of the current piece count) and `far` (farthest reach seen). For each `i`, update `far = max(far, i + reach[i])`.
3. When `i == end`: if `far <= i` return `-1`; otherwise count one more piece and set `end = far`; stop once `end >= n`.
4. Return the count.

## Complexity

- **Time:** O(W + w · n), where `W` is the total length of the words, `w` their number and `n = len(target)`.
- **Space:** O(n + longest word).

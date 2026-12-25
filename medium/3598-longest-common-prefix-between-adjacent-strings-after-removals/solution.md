# 3598. Longest Common Prefix Between Adjacent Strings After Removals

**Difficulty:** Medium · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/longest-common-prefix-between-adjacent-strings-after-removals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every index `i`, delete `words[i]` and report the longest common prefix over all pairs of neighbours in what is left (0 if fewer than two words remain).

## Idea

Removing `words[i]` destroys only the pairs `(i-1, i)` and `(i, i+1)` and creates one new pair `(i-1, i+1)`. Every other adjacent pair is unchanged. So precompute `pairs[j] = lcp(words[j], words[j+1])` with prefix maxima and suffix maxima; for removal `i` the answer is the max of:

- the best pair entirely left of `i` (`pairs[0..i-2]`),
- the best pair entirely right of `i` (`pairs[i+1..]`),
- `lcp(words[i-1], words[i+1])` when both exist.

## Steps

1. Compute `pairs`, then prefix maxima and suffix maxima.
2. For each `i` combine the three candidates above.

## Complexity

- **Time:** O(L), the total length of the words (each lcp is bounded by a word length, and each word takes part in a constant number of them).
- **Space:** O(n).

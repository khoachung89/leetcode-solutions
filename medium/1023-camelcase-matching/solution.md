# 1023. Camelcase Matching

**Difficulty:** Medium · **Tags:** Array, Two Pointers, String, Trie, String Matching · [Problem on LeetCode](https://leetcode.com/problems/camelcase-matching/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query word, decide whether it can be produced from the pattern by inserting only lowercase letters (anywhere, any number). Return one boolean per query.

## Idea

"Insert letters into the pattern to get the query" is the same as "the pattern is a subsequence of the query", with one extra rule: every query letter that is not used to match the pattern was inserted, so it must be lowercase. Scan the query with a pointer into the pattern; matching greedily (as early as possible) is safe for subsequences, and any unmatched uppercase letter is an immediate failure.

## Steps

1. For a query, set `j = 0` (next pattern position).
2. For each character `ch` of the query:
   - if `j` is inside the pattern and `ch == pattern[j]`, advance `j`;
   - else if `ch` is uppercase, the query fails.
3. The query matches if `j` reached the end of the pattern.
4. Do this for every query.

## Complexity

- **Time:** O(total length of the queries): each query is scanned once (the pattern pointer only moves forward).
- **Space:** O(1) besides the output.

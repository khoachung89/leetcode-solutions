# 1061. Lexicographically Smallest Equivalent String

**Difficulty:** Medium · **Tags:** String, Union-Find · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-equivalent-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two equal-length strings pair up letters position by position, and each pair says the two letters are equivalent. Equivalence is reflexive, symmetric and transitive. Rewrite a third string, replacing each letter with any equivalent one, so that the result is as small as possible in dictionary order.

## Idea

The pairs glue letters into groups (the connected components of a graph on 26 letters). Each letter of the third string is independent, so the best choice for it is simply the smallest letter in its group.

Union-find builds the groups. If every union makes the **smaller** root the parent of the larger one, then the root of each group is always its smallest letter, and `find(c)` directly gives the replacement. With only 26 letters the structure is tiny.

## Steps

1. Start with `parent[c] = c` for the 26 letters.
2. For each position `i`, find the roots of `s1[i]` and `s2[i]`; if they differ, attach the larger root under the smaller.
3. Build the answer by replacing each character `c` of `baseStr` with `find(c)`.

## Complexity

- **Time:** O((n + m) * α(26)), effectively O(n + m) for strings of length `n` and the base string of length `m`.
- **Space:** O(1) for the 26-entry parent array (plus the output string).

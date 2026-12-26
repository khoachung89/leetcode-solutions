# 676. Implement Magic Dictionary

**Difficulty:** Medium · **Tags:** Hash Table, String, Depth-First Search, Design, Trie · [Problem on LeetCode](https://leetcode.com/problems/implement-magic-dictionary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Store a list of distinct words, then answer queries: can the query word be turned into one of the stored words by changing exactly one letter (to a different letter)?

## Idea

Two words differ in exactly one position `i` exactly when they agree after position `i` is masked with `*`. So precompute, for every stored word and every position, the masked pattern (`hello` gives `*ello`, `h*llo`, ...) and count how many distinct words produce it. A query then checks its own patterns.

One trap: the query word may itself be stored, and it produces all of its own patterns. "Exactly one change" forbids matching itself, so a pattern only proves a match when its count is larger than 1 if the query is stored, or at least 1 otherwise.

## Steps

1. `buildDict`: for each new word `w` add it to a set, and for each `i` increment `count[w[:i] + "*" + w[i+1:]]`.
2. `search(q)`: let `own = 1` if `q` is in the set, else `0`.
3. For each `i`, build the pattern of `q` at `i`; if `count[pattern] > own`, return true.
4. Return false.

## Complexity

- **Time:** O(sum of L²) to build (L patterns of length L per word), O(L²) per search.
- **Space:** O(sum of L²) for the patterns.

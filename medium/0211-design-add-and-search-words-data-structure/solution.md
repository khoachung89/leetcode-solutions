# 211. Design Add and Search Words Data Structure

**Difficulty:** Medium · **Tags:** String, Depth-First Search, Design, Trie · [Problem on LeetCode](https://leetcode.com/problems/design-add-and-search-words-data-structure/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Store lowercase words and answer whether a pattern matches some stored word exactly in length, where a `.` in the pattern may stand for any single letter.

## Idea

Keep the words in a trie (see problem 208). A pattern without dots is a single walk down the trie. A dot simply means "any child here", so the walk turns into a depth-first search that branches at dots and follows one edge for a letter. Paths that break are abandoned immediately, so in practice only a small part of the trie is visited. A match needs the pattern to end on a node marked as the end of a word.

## Steps

1. `addWord(word)`: insert into the trie as in problem 208, marking the last node.
2. `search(word)`: `dfs(node, i)`:
   - if `i == len(word)`, return `node.isWord`;
   - if `word[i]` is `.`, return true if `dfs(child, i + 1)` is true for any child;
   - otherwise follow the child for `word[i]`, failing if it is missing.
3. Start with `dfs(root, 0)`.

## Complexity

- **Time:** O(L) for `addWord`; `search` is O(L) without dots and at most O(26^d · L) with d dots (bounded by the trie size).
- **Space:** O(total letters inserted) for the trie, plus O(L) recursion depth.

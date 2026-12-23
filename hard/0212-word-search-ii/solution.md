# 212. Word Search II

**Difficulty:** Hard · **Tags:** Array, String, Backtracking, Trie, Matrix · [Problem on LeetCode](https://leetcode.com/problems/word-search-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a grid of letters and a list of words, return every word that can be traced through horizontally or vertically adjacent cells without reusing a cell within one word. The result may be in any order.

## Idea

Running the single-word search (problem 79) once per word repeats the same grid walks over and over. Instead, put all words into a trie and run one backtracking search per starting cell, walking the trie in step with the grid. A path is abandoned the moment its letters stop being a prefix of any word, so all words share the work on their common prefixes.

Two refinements keep it fast: clear a word from the trie once it is found (so it is reported once), and delete a trie node when it has no children and no word left, so later searches never enter branches with nothing left to find.

## Steps

1. Insert every word into a trie, storing the full word on its last node.
2. For each cell whose letter is a child of the root, start a DFS with the root as parent.
3. In the DFS: step to the child node for the cell's letter; if it holds a word, record it and clear it.
4. Mark the cell (overwrite with `#`), recurse into neighbours whose letter is a child of the current node, then restore the cell.
5. If the child node is now empty (no children, no word), remove it from its parent.
6. Return the recorded words.

## Complexity

- **Time:** O(R·C·4·3^(L-1)) in the worst case, where L is the longest word length; pruning makes typical runs much faster. Building the trie costs O(total letters).
- **Space:** O(total letters) for the trie plus O(L) recursion depth.

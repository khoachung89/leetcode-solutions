# 988. Smallest String Starting From Leaf

**Difficulty:** Medium · **Tags:** String, Backtracking, Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/smallest-string-starting-from-leaf/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node holds a letter (0 is `a`, 25 is `z`). Every leaf spells a word by reading letters from that leaf up to the root. Return the lexicographically smallest such word.

## Idea

The tempting shortcut, "at each node keep the smaller of the two child answers", is wrong: the words are read from the bottom, so the comparison of two children's suffixes can flip once the parent's letters are appended (a shorter prefix can lose after more letters follow). The safe approach is to build the complete leaf-to-root word for every leaf and compare those whole words.

While walking down, prepend each node's letter to the string carried from its parent; at a leaf that string is already the word read upward.

## Steps

1. Start a stack with the root and its single letter.
2. Pop a node with its string `s` (the word from this node up to the root).
3. If it is a leaf, keep `s` if it is smaller than the best so far.
4. Otherwise push each child with `childLetter + s`.
5. Return the best word.

## Complexity

- **Time:** O(n · h), where h is the tree height: each node builds a string of length up to h.
- **Space:** O(n · h) in the worst case for the strings on the stack (O(h) strings of length O(h) for a balanced traversal).

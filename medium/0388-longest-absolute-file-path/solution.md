# 388. Longest Absolute File Path

**Difficulty:** Medium · **Tags:** String, Stack, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/longest-absolute-file-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A file system is serialized as lines, where the number of leading tab characters gives the depth of each entry. Return the length of the longest full path (with `/` separators) that ends in a file, or `0` if there is no file. A name containing a dot is a file.

## Idea

The lines are a pre-order walk of the tree, so when we read an entry at depth `d`, its ancestors are exactly the last directory seen at each depth `0 .. d-1`. Keep, for every depth, the length of the path up to and including that directory's slash. Seeing a new directory at depth `d` discards everything deeper, which is a stack.

## Steps

1. Keep `prefix` with `prefix[0] = 0`; `prefix[d]` is the length of the parent path for an entry at depth `d`.
2. For each line, count leading tabs to get `depth`, and the name length `len`.
3. If the name has a dot it is a file: update `best` with `prefix[depth] + len`.
4. Otherwise it is a directory: cut `prefix` back to `depth + 1` entries and push `prefix[depth] + len + 1` (the `+1` is the slash).
5. Return `best`.

## Complexity

- **Time:** O(n) over the input length.
- **Space:** O(depth) for the stack (plus the split lines).

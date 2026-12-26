# 1233. Remove Sub-Folders from the Filesystem

**Difficulty:** Medium · **Tags:** Array, String, Depth-First Search, Trie · [Problem on LeetCode](https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct absolute folder paths, drop every path that lies inside another listed path and return the rest, in any order.

## Idea

Sort the paths as strings. A folder's sub-folders start with the folder's path, so they sort right after it, before any unrelated path that would break the run. So it is enough to compare each path with the last path we kept: it is a sub-folder exactly when it starts with that path **followed by `/`**. The slash matters: `/a/bc` starts with `/a/b` but is not inside it.

Why can no other path slip in between a kept folder `P` and its sub-folders? Paths use only lowercase letters and `/`, and `/` sorts before every letter. So every path that starts with `P/` comes before every path `P` + letter (`/ab` after all of `/a/...`), and nothing else sorts between `P` and `P/...`. A trie of path components gives the same result without this ordering argument.

## Steps

1. Sort the paths.
2. Walk them; keep a path if the list of kept paths is empty or the path does not start with `last_kept + "/"`.
3. Return the kept paths.

## Complexity

- **Time:** O(n · L · log n) for sorting n paths of length up to L, plus O(n · L) for the prefix checks.
- **Space:** O(n · L) for the sorted copy and the answer.

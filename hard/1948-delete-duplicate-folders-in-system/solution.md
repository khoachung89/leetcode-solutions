# 1948. Delete Duplicate Folders in System

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Depth-First Search, Trie, Sorting, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/delete-duplicate-folders-in-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A file system is given as a list of folder paths. Two folders are duplicates when they hold the same non-empty structure of subfolders (same names, recursively), wherever they sit and whatever they are called themselves. Every folder that has a duplicate is deleted together with everything below it, in a single round, and the remaining paths are returned in any order.

## Idea

1. **Build the tree.** Insert all paths into a trie of folder names.
2. **Name each structure.** Two subtrees are equal exactly when their children carry the same names leading to equal subtrees. Give each distinct structure a small integer id, bottom-up: the key of a node is the *sorted* list of `(child name, child id)` pairs, and a hash map turns that key into an id (a new id the first time a key is seen). Sorting makes the key independent of insertion order. Using child ids instead of whole nested strings keeps keys short, so the work stays near-linear.
3. **Count.** Count how many folders have each id. A folder is deleted when its id occurs more than once, unless its structure is empty: leaves are never duplicates by the rules.
4. **Collect.** Go down from the root, skip deleted folders (their subtrees go with them), and record the path of every folder that is kept.

All marks are computed on the original tree before anything is removed, which is exactly the "single round" rule.

## Steps

1. Insert every path into a trie (node 0 is the root), remembering each node's parent and name. A child is always created after its parent, so its index is larger.
2. Bottom-up, by walking indexes from the largest down (children before parents, no recursion needed for paths 500 deep): build each node's sorted `(name, childId)` key, map it to an id, count the id.
3. Note the id of the empty key (leaves).
4. Top-down, by walking indexes upwards: a node survives when its parent survived and its id is the empty one or has count 1; its path is its parent's path plus its name. Output every surviving path.

## Complexity

- **Time:** O(N log N) over the `N` trie nodes (sorting each node's children), plus the cost of reading the input names.
- **Space:** O(N) for the trie, ids and the output.

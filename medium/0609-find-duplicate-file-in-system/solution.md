# 609. Find Duplicate File in System

**Difficulty:** Medium · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/find-duplicate-file-in-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each input string describes one directory and the files in it, each file written as `name(content)`. Report every set of two or more files (as full paths) that have identical content. Groups and paths may come in any order.

## Idea

"Files with the same content" is a grouping question, so the content string itself is the hash key. All the work is parsing: split an entry on spaces, the first token is the directory, and each later token splits at its `(` into a name and the content (dropping the closing `)`).

## Steps

1. Create a map `content -> list of full paths`.
2. For each entry, split on spaces; `dir` is the first token.
3. For each file token, find `(`; the name is before it, the content between it and the final `)`. Append `dir + "/" + name` to the content's list.
4. Return every list with at least two paths.

## Complexity

- **Time:** O(L), where L is the total length of the input: each character is scanned a constant number of times (hashing a content string is linear in its length).
- **Space:** O(L) for the map.

## Follow-up notes

On a real file system the contents are not in memory. One would first group by file size, then by a hash of the bytes (or of the first chunk), and only compare full contents byte by byte within a group whose hashes match.

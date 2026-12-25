# 71. Simplify Path

**Difficulty:** Medium · **Tags:** String, Stack · [Problem on LeetCode](https://leetcode.com/problems/simplify-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn an absolute Unix-style path into its canonical form: one slash between names, no trailing slash, `.` (current directory) removed, and `..` (parent directory) applied by dropping the previous name. `..` at the root stays at the root, and any other name made of dots, such as `...`, is an ordinary directory name.

## Idea

Splitting on `/` turns the path into a list of pieces. Repeated slashes produce empty pieces, which, like `.`, change nothing. What remains is a walk through the directory tree: a name goes one level down and `..` goes one level up. A stack models that walk exactly; its contents at the end, from bottom to top, are the canonical path.

```
"/a/./b/../../c/"  ->  ["", "a", ".", "b", "..", "..", "c", ""]
push a  -> [a]
skip .  -> [a]
push b  -> [a, b]
..      -> [a]
..      -> []
push c  -> [c]          ->  "/c"
```

## Steps

1. Split `path` on `/`.
2. For each piece:
   - `""` or `"."`: skip.
   - `".."`: pop if the stack is not empty.
   - anything else: push.
3. Return `"/"` followed by the stack joined with `"/"` (just `"/"` when the stack is empty).

## Complexity

- **Time:** O(n) for a path of length n.
- **Space:** O(n) for the pieces and the stack.

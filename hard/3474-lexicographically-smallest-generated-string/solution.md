# 3474. Lexicographically Smallest Generated String

**Difficulty:** Hard · **Tags:** String, Greedy, String Matching · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-generated-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a word of length `n + m - 1`. For each index `i` of the `T`/`F` pattern `str1`, the window of the word starting at `i` with length `m` must equal `str2` when the pattern says `T` and must differ from it when it says `F`. Return the smallest such word, or the empty string if none exists.

## Idea

`T` windows leave no choice: they copy `str2` into the word, and two overlapping copies that disagree mean there is no answer. Every other cell is free and should be `a`, the smallest letter. Then an `F` window may accidentally equal `str2`; to break it we must change one of its free cells. Changing a cell from `a` to `b` is the smallest possible increase, and doing it at the **rightmost** free cell of the window hurts the lexicographic order least. Scanning `F` windows from left to right and fixing each one as it comes keeps the word as small as possible. If an equal `F` window has no free cell, no answer exists.

## Steps

1. Copy `str2` for every `T` index, marking those cells fixed; return `""` on a conflict.
2. Fill every free cell with `a`.
3. For each `F` index from left to right, if its window equals `str2`, set its rightmost free cell to `b`; return `""` if there is no free cell.
4. Return the word.

## Complexity

- **Time:** O(n · m) for the copies and window comparisons.
- **Space:** O(n + m) for the word and the fixed marks.

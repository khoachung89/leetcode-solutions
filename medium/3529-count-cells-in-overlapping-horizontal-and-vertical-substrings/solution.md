# 3529. Count Cells in Overlapping Horizontal and Vertical Substrings

**Difficulty:** Medium · **Tags:** Array, String, Rolling Hash, String Matching, Matrix, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid of letters can be read two ways: row by row (continuing from the end of one row onto the next) or column by column (continuing from the bottom of one column onto the top of the next). Count the cells that are part of some occurrence of `pattern` in the row-by-row reading and also part of some occurrence in the column-by-column reading.

## Idea

Each reading is just a string of length `m·n`: the row-major and the column-major flattening of the grid. So the problem splits into two independent string questions, "which positions of this text are covered by at least one match of the pattern?", plus an index translation between the two orders (cell `(r, c)` is position `r·n + c` in row-major and `c·m + r` in column-major).

Finding all matches is classic linear-time string matching (KMP here; a Z-function or rolling hash also work). Matches may overlap and can be numerous, so marking each match cell by cell could cost O(text · pattern). Instead add +1 at a match's start and -1 just after its end in a difference array; a running sum then tells, for every position, whether some match covers it.

## Steps

1. Build the KMP failure function of `pattern`.
2. For each flattening, run KMP; at every full match ending at `i`, do `diff[i-p+1] += 1` and `diff[i+1] -= 1`. Prefix-sum `diff` to get a covered flag per position.
3. Count the cells `(r, c)` covered in both: `horizontal[r·n + c]` and `vertical[c·m + r]`.

## Complexity

- **Time:** O(m·n + p).
- **Space:** O(m·n + p).

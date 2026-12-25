# 3170. Lexicographically Minimum String After Removing Stars

**Difficulty:** Medium · **Tags:** Hash Table, String, Stack, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string holds lowercase letters and `*`. Every `*` must be deleted together with one smallest letter standing to its left. Choose those letters so the final string is as small as possible in dictionary order, and return it.

## Idea

Which letter value goes is forced (the smallest one to the left), so the only choice is *which copy* of it. Deleting an earlier copy lets a larger letter after it slide forward into its place, which makes the string bigger; deleting the **latest** copy keeps the prefix unchanged as long as possible. So each `*` removes the rightmost occurrence of the smallest letter seen so far.

Keep 26 stacks holding the positions of each letter that is still present. For a `*`, scan from `a` to `z`, pop the first non-empty stack and mark that position removed. At the end, rebuild the string from the unmarked letters.

## Steps

1. For each position: a letter pushes its index onto its stack.
2. A `*` marks itself removed, finds the smallest letter with a non-empty stack and marks the popped index removed.
3. Return the letters not marked.

## Complexity

- **Time:** O(26 · n).
- **Space:** O(n).

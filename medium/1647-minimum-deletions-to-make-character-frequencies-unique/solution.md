# 1647. Minimum Deletions to Make Character Frequencies Unique

**Difficulty:** Medium · **Tags:** Hash Table, String, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Delete as few characters as possible from a lowercase string so that no two distinct letters that remain occur the same number of times (a letter deleted completely no longer counts).

## Idea
Only the counts matter. Sort the counts from largest to smallest. The largest keeps its value; each next count must be strictly smaller than the one kept before it, so it may keep at most `previous - 1` (and never below 0). Lowering a count only as far as needed is optimal: keeping more of a big count never hurts the smaller ones, because they are capped by the same falling limit anyway.

## Steps
1. Count each letter and sort the nonzero counts in descending order.
2. Set `allowed` to the string length.
3. For each count `f`: keep `min(f, allowed)`, add `f - keep` to the answer, then set `allowed = max(keep - 1, 0)`.
4. Return the total deletions.

## Complexity
- **Time:** O(n + A log A) with `A = 26` letters, so O(n).
- **Space:** O(A) for the counts.

# 2923. Find Champion I

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-champion-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A square 0/1 matrix records, for every pair of teams, which one is stronger, and the relation is transitive. Return the team that no other team beats.

## Idea

One could scan each row for a team that beats everyone (O(n²)), but a single elimination pass is enough. Keep a candidate; for each next team `i`, if `i` beats the candidate, the candidate cannot be the champion and `i` takes over. Otherwise `i` loses to the candidate and is out. The champion beats everyone, so once it becomes the candidate it is never replaced, and it must become the candidate when the scan reaches it (if not earlier).

## Steps

1. `cand = 0`.
2. For `i = 1..n-1`: if `grid[i][cand] == 1`, set `cand = i`.
3. Return `cand`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

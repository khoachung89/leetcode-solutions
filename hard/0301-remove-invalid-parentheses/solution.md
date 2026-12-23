# 301. Remove Invalid Parentheses

**Difficulty:** Hard · **Tags:** String, Backtracking, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/remove-invalid-parentheses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete as few brackets as possible from a string (letters stay) so that its parentheses become balanced, and return every distinct string that can be obtained with that minimum number of deletions.

## Idea

One left-to-right scan tells us exactly how many brackets of each kind must go: every `)` that finds no open `(` must be deleted, and every `(` still open at the end must be deleted. Knowing these two counts, we only need to choose *which* brackets to drop. A backtracking walk decides keep or drop for each bracket, never drops more than the counts allow, and never keeps a `)` that would close nothing. Any full walk that ends balanced with both counts used up is a minimal answer; a set removes duplicates that come from dropping different but equal characters.

## Steps

1. Scan once: `open` counts unmatched `(`; a `)` with `open == 0` increments `removeRight`. At the end `removeLeft = open`.
2. `dfs(i, balance, rmLeft, rmRight)` over positions, building the current string:
   - at the end, record the string if `balance == 0` and both counts are 0;
   - if `s[i]` is `(` and `rmLeft > 0`, try dropping it; likewise `)` with `rmRight`;
   - try keeping it, unless it is `)` while `balance == 0`; keeping `(` raises the balance, keeping `)` lowers it, letters do not change it.
3. Return the collected set as a list (any order).

## Complexity

- **Time:** O(2^n · n) in the worst case, but the removal counts prune most branches.
- **Space:** O(n) recursion depth, plus the output.

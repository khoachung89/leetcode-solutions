# 2899. Last Visited Integers

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/last-visited-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array mixes positive integers with `-1` markers. For every marker, report the integer seen `k` steps back among the integers so far, where `k` is the marker's position inside its current run of consecutive markers; report `-1` if there are not that many integers.

## Idea

Keep the integers in a list in arrival order and count how long the current run of `-1` values is. The k-th marker of a run looks at `seen[len - k]`. A new integer resets the run counter to zero.

## Steps

1. `seen = []`, `ans = []`, `k = 0`.
2. For each `x`: if `x == -1`, increment `k` and append `seen[len - k]` when `k <= len(seen)`, else `-1`.
3. Otherwise append `x` to `seen` and set `k = 0`.
4. Return `ans`.

## Complexity

- **Time:** O(n), constant work per element.
- **Space:** O(n) for the stored integers.

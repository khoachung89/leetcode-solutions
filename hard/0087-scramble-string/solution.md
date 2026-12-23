# 87. Scramble String

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/scramble-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string is scrambled by recursively cutting it into two non-empty parts, optionally swapping the two parts, and scrambling each part again (a piece of length 1 stays as it is). Given two strings of the same length, decide whether the second can be produced from the first this way.

## Idea

Look at the **first cut** of `s1` into a left piece of length `k` and a right piece of length `L - k`. Either the pieces were left in order or they were swapped:

```
not swapped:   s1 = [ A (k) | B (L-k) ]      s2 = [ A' (k) | B' (L-k) ]
swapped:       s1 = [ A (k) | B (L-k) ]      s2 = [ B' (L-k) | A' (k) ]
```

Here `A'` must be a scramble of `A` and `B'` a scramble of `B`. So the question for the whole strings reduces to the same question on shorter substrings, which overlap heavily: a natural **dynamic programming** over substrings.

Every subproblem is "is `s1[i : i+L]` a scramble of `s2[j : j+L]`?", described by three numbers `(L, i, j)`. Let `dp[L][i][j]` hold the answer. Pieces of length 1 match when the characters are equal. A longer pair matches if some cut `k` (1 ≤ k < L) works in either orientation:

- in order: `dp[k][i][j] and dp[L-k][i+k][j+k]`
- swapped: `dp[k][i][j+L-k] and dp[L-k][i+k][j]`

Filling by increasing `L` guarantees every shorter answer is ready when it is needed.

A top-down recursion with memoisation on `(i, j, L)` is the same algorithm; pruning with a character-count check makes it fast in practice.

## Steps

1. If the lengths differ, return `false`.
2. `dp[1][i][j] = (s1[i] == s2[j])` for all `i`, `j`.
3. For `L` from 2 to `n`, for every valid `i`, `j`: set `dp[L][i][j]` to `true` if any `k` in `1..L-1` satisfies one of the two conditions above.
4. Return `dp[n][0][0]`.

## Complexity

- **Time:** O(n⁴): O(n³) states, each trying up to n cuts. With `n ≤ 30` that is well under a million steps.
- **Space:** O(n³) for the table.

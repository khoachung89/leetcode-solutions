# 3981. Count Distinct Ways to Form Target from Two Strings

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build `target` character by character, taking each character from a matching position of `word1` or of `word2`. Positions taken from the same word must increase, and both words must be used at least once. Count the different choices modulo 10^9 + 7.

## Idea

First drop the "both words" rule: count all valid choices, then subtract those that use only `word1` and those that use only `word2` (each is the classic count of a word's subsequences equal to `target`).

For the full count, process `target` from the end. `F_i[p][q]` is the number of ways to form `target[i:]` with `word1` positions `≥ p` and `word2` positions `≥ q`. Character `target[i]` either comes from `word1` at some `p' ≥ p` with `word1[p'] = target[i]`, after which the state is `(p' + 1, q)`, or from `word2` at some `q' ≥ q`, giving `(p, q' + 1)`. Summing over all `p'` directly costs another factor of 100, so keep suffix sums:

- `A[p][q] = A[p + 1][q] + [word1[p] = target[i]] · F_{i+1}[p + 1][q]`
- `B[p][q] = B[p][q + 1] + [word2[q] = target[i]] · F_{i+1}[p][q + 1]`
- `F_i[p][q] = A[p][q] + B[p][q]`

with `F_L = 1` everywhere. The answer is `F_0[0][0] - single(word1) - single(word2)`, taken modulo.

## Steps

1. Start with `F` filled with 1 (nothing left to form).
2. For `i = L - 1 .. 0`, build `A` by `p` descending, then the new `F` by `q` descending with a running `B`.
3. Count the subsequence matches of `target` in each word alone with the 1D distinct-subsequences DP.
4. Return `(F[0][0] - s1 - s2) mod 10^9 + 7`, made non-negative.

## Complexity

- **Time:** O(L · n1 · n2), about 10^6 steps.
- **Space:** O(n1 · n2) for two layers.

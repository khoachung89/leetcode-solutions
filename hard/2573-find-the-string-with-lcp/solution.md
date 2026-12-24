# 2573. Find the String with LCP

**Difficulty:** Hard · **Tags:** Array, String, Dynamic Programming, Greedy, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-the-string-with-lcp/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An `n x n` matrix claims to be the table of longest common prefixes of every pair of suffixes of some lowercase string of length `n` (`lcp[i][j]` for the suffixes starting at `i` and `j`). Build the alphabetically smallest string that has exactly this table, or return `""` if no string does.

## Idea

Split the work into **construct** and **verify**.

- **Construct.** Only the zero / non-zero pattern decides which letters are equal: `lcp[i][j] > 0` means `word[i] == word[j]`. To get the smallest string, scan left to right: the first position that has no letter yet gets the smallest letter not used so far (a smaller letter than that would have to equal some earlier letter, but those classes are already closed), and every later `j` with `lcp[i][j] > 0` gets the same letter. If more than 26 letters are needed, there is no answer.
- **Verify.** The greedy only looked at part of the matrix, so the whole table must be checked. The real LCP table of a string satisfies the recurrence `lcp[i][j] = lcp[i+1][j+1] + 1` when `word[i] == word[j]` (just `1` on the last row or column) and `0` otherwise. Compute that from the bottom-right corner, reading the already-checked values `lcp[i+1][j+1]` from the input, and compare every cell. Any mismatch (wrong diagonal, asymmetry, impossible lengths) means `""`.

Because equal letters are forced by the table and the greedy picks the smallest choice at each new class, the string that passes verification is the unique smallest answer.

## Steps

1. `word = [unset] * n`, `letter = 0`.
2. For `i` in `0..n-1` with `word[i]` unset: if `letter == 26` return `""`; give `word[j]` the letter `letter` for every `j >= i` with `lcp[i][j] > 0`; `letter += 1`.
3. For `i` and `j` from `n-1` down to 0: expected is `0` if `word[i] != word[j]`, `1` if `i` or `j` is `n-1`, else `lcp[i+1][j+1] + 1`. If `lcp[i][j]` differs, return `""`.
4. Return `word` as a string.

## Complexity

- **Time:** O(n^2) for both passes.
- **Space:** O(n) besides the input.

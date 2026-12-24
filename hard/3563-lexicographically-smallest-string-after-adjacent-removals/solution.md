# 3563. Lexicographically Smallest String After Adjacent Removals

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-adjacent-removals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may delete any pair of neighbouring letters that are adjacent in the circular alphabet, as many times as you like. Return the lexicographically smallest string you can end with.

## Idea

Removals pair letters like brackets: pairs never cross, and a letter is only removed together with a partner after everything between them is gone. So first find, by interval DP, which ranges `s[i..j]` can vanish completely: `s[i]` pairs with some `s[k]`, the inside `s[i+1..k-1]` vanishes, and the rest `s[k+1..j]` vanishes on its own. Then work on suffixes: from `s[i:]` either keep `s[i]` (and the rest is the best result of `s[i+1:]`, since nothing can cross a kept letter) or delete a whole vanishing block `s[i..j]` and continue from `j + 1`. Take the smallest candidate.

## Steps

1. `gone[i][j]` for even-length ranges by increasing length, trying each partner `k` of `s[i]`.
2. `best[n] = ""`; for `i` from `n - 1` down: `best[i] = min(s[i] + best[i + 1], best[j + 1] for every j with gone[i][j])`.
3. Return `best[0]`.

## Complexity

- **Time:** O(n³) for the interval DP plus O(n³) for the string comparisons.
- **Space:** O(n²).

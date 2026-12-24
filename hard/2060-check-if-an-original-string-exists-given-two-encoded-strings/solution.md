# 2060. Check if an Original String Exists Given Two Encoded Strings

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A lowercase string can be encoded by cutting it into pieces and replacing some pieces by their lengths, written as digits. Given two encoded strings, decide whether one original string could have produced both.

## Idea

A digit run is a promise of "some number of unknown letters", and a run such as `123` may mean 123, 1+23, 12+3 or 1+2+3. Instead of materialising wildcards, walk both strings at once and keep a single number: `diff`, how many more characters the consumed part of `s1` stands for than the consumed part of `s2`.

- A digit run in `s1` adds its value to `diff`; in `s2` it subtracts. Reading one prefix of the run at a time covers every way of splitting it.
- If `diff > 0`, `s1` already owes wildcards, so the next letter of `s2` is absorbed by one of them (`diff - 1`); symmetrically for `diff < 0`.
- If `diff == 0`, both sides are aligned and the next letters must be equal.

The state `(i, j, diff)` fully describes the situation, and there are at most 41 · 41 · ~2000 of them, so memoised DFS is fast.

## Steps

1. `dfs(i, j, diff)`: if both strings are consumed, succeed exactly when `diff == 0`.
2. If `s1[i]` is a digit, for each number formed by the next 1, 2 or 3 digits try `dfs(after, j, diff + value)`.
3. Else if `s2[j]` is a digit, do the same with `diff - value`.
4. Else if `diff > 0`, consume a letter of `s2`: `dfs(i, j + 1, diff - 1)`; if `diff < 0`, consume a letter of `s1`.
5. Else (`diff == 0`) both current letters must exist and match: `dfs(i + 1, j + 1, 0)`.
6. Memoise on `(i, j, diff)` and return `dfs(0, 0, 0)`.

## Complexity

- **Time:** O(n1 · n2 · D) states, D ≈ 2000 possible differences, each doing O(1) work (at most 3 digit branches).
- **Space:** O(n1 · n2 · D) for the memo in the worst case.

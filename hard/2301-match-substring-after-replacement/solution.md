# 2301. Match Substring After Replacement

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, String Matching · [Problem on LeetCode](https://leetcode.com/problems/match-substring-after-replacement/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may change characters of a pattern `sub` according to a list of allowed one-way substitutions (each position changed at most once). Decide whether some version of `sub` produced this way appears as a contiguous piece of `s`.

## Idea

Because each position of `sub` is changed independently and at most once, position `j` of `sub` matches a character `c` of `s` exactly when `sub[j] == c` or the pair `(sub[j], c)` is an allowed substitution. So matching at a fixed start is a character-by-character test, and the only question is how fast each test is. Store the allowed pairs in a 128 x 128 boolean table so each test is O(1), then try every start position. With both lengths at most a few thousand, `O(n * m)` simple comparisons is fast enough.

## Steps

1. Build `can[a][b] = true` for every allowed substitution `a -> b`.
2. For every start `i` with `i + len(sub) <= len(s)`:
   - compare `sub[j]` with `s[i + j]` for each `j`; the pair is fine if the characters are equal or `can[sub[j]][s[i + j]]` holds;
   - stop at the first bad pair; if none is bad, return `true`.
3. Return `false` if no start worked.

Note the direction: a substitution changes a character of `sub`, never one of `s`.

## Complexity

- **Time:** O(n * m + |mappings|), where `n = len(s)` and `m = len(sub)`.
- **Space:** O(1), the table has a fixed 128 x 128 size.

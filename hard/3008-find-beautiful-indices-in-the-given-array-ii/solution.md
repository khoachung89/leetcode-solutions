# 3008. Find Beautiful Indices in the Given Array II

**Difficulty:** Hard · **Tags:** Two Pointers, String, Binary Search, Rolling Hash, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm · [Problem on LeetCode](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return, in increasing order, every index `i` where pattern `a` starts in `s` and pattern `b` starts at some index `j` with `|i - j| ≤ k`.

## Idea

Two separate jobs:

1. **Find all matches.** Comparing the pattern at every position costs O(n · m). The Knuth-Morris-Pratt algorithm finds every start of a pattern in O(n + m) by reusing the longest border of the matched prefix after a mismatch. Run it once for `a` and once for `b`; both lists come out sorted.
2. **Pair them up.** For each start `i` of `a` we only need the nearest start of `b` that is not too far on the left. Keep a pointer `p` into the `b` list and advance it while `B[p] < i - k`. Because the `a` starts increase, a `b` start that is too far left for `i` is too far left for every later `i`, so the pointer never moves back. Then `i` is beautiful exactly when `B[p]` exists and `B[p] ≤ i + k`.

The same code handles the larger limits of the second version of this problem.

## Steps

1. Build the KMP failure table of a pattern and scan `s` to collect its start indexes; do it for `a` and `b`.
2. Walk the `a` starts with a pointer `p` into the `b` starts, skipping those below `i - k`.
3. Keep `i` if `B[p] ≤ i + k`.

## Complexity

- **Time:** O(|s| + |a| + |b|).
- **Space:** O(|s|) for the match lists.

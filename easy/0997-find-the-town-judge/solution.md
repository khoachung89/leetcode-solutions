# 997. Find the Town Judge

**Difficulty:** Easy · **Tags:** Array, Hash Table, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/find-the-town-judge/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

People are labelled 1 to `n`, and a list of pairs `[a, b]` says person `a` trusts person `b`. The judge, if one exists, trusts nobody and is trusted by everyone else. Return the judge's label, or -1.

## Idea

Read the pairs as directed edges. The judge has out-degree 0 and in-degree `n - 1`. Keep one score per person: +1 for each incoming edge, −1 for each outgoing one. Since a person can be trusted by at most `n - 1` others (pairs are distinct and nobody trusts themselves), a score of `n - 1` is possible only with in-degree `n - 1` and out-degree 0, which is exactly the judge.

## Steps

1. Make an array `score` of size `n + 1`.
2. For each pair `[a, b]`: `score[a] -= 1`, `score[b] += 1`.
3. Return the first person whose score equals `n - 1`, or -1 if there is none.

## Complexity

- **Time:** O(n + t) for t trust pairs.
- **Space:** O(n).

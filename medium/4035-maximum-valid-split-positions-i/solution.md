# 4035. Maximum Valid Split Positions I

**Difficulty:** Medium · **Tags:** Array, Math, Enumeration, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-valid-split-positions-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
You may delete at most one element. Then count cut points where the gcd of the left part equals the gcd of the right part, and maximise that count.

## Idea
With `n <= 1000` we can afford to try every choice (no deletion, or delete index `j`) and score each resulting array in linear time. Scoring uses a suffix-gcd array and a running prefix gcd: a cut after index `i` is valid when the prefix gcd up to `i` equals the suffix gcd from `i + 1`.

## Steps
1. Write `score(arr)`: build suffix gcds, walk left to right with a running prefix gcd and count equal pairs.
2. Answer = max of `score(nums)` and `score(nums without j)` for every `j`.

## Complexity
- **Time:** O(n² log V), where V is the largest value (gcd cost).
- **Space:** O(n).

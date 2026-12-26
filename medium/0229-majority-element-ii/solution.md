# 229. Majority Element II

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting, Counting, Boyer–Moore Majority Vote Algorithm · [Problem on LeetCode](https://leetcode.com/problems/majority-element-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return every value that occurs more than `⌊n / 3⌋` times in an integer array, in any order, ideally in linear time and constant extra space.

## Idea

At most **two** values can each appear more than `n / 3` times (three of them would need more than `n` elements). Boyer-Moore voting generalises: keep two candidates with counters. A new value that matches neither candidate and finds both counters positive "cancels" one vote from each, removing a group of three distinct values. A value that occurs more than `n / 3` times cannot be cancelled away completely, since each cancellation also uses up two other values and there are fewer than `2n / 3` of those, so it ends as one of the two candidates.

The voting only guarantees that real answers are among the candidates, not that the candidates are answers, so a second pass counts them.

## Steps

1. Candidates `cand1`, `cand2` with counts `cnt1 = cnt2 = 0` (the initial candidates differ so one value never fills both slots).
2. For each `x`:
   - if `x == cand1`: `cnt1++`; else if `x == cand2`: `cnt2++`;
   - else if `cnt1 == 0`: take `x` as `cand1`; else if `cnt2 == 0`: take `x` as `cand2`;
   - else decrement both counts.
3. Count both candidates in a second pass and keep those with count `> n / 3`.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1).

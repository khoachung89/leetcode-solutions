# 1395. Count Number of Teams

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-teams/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct ratings in a line, count the triples of positions `i < j < k` whose ratings are strictly increasing or strictly decreasing.

## Idea

Trying all triples is O(n^3). Instead, **fix the middle position `j`**. A valid triple with middle `j` picks one element on the left and one on the right:

- increasing: a smaller rating on the left and a larger one on the right, `lessLeft * greaterRight` choices;
- decreasing: a larger rating on the left and a smaller one on the right, `greaterLeft * lessRight` choices.

The left and right choices are independent, so they multiply. Since ratings are distinct, `greaterLeft = j - lessLeft` and `greaterRight = (n - 1 - j) - lessRight`, so only two counts per `j` are needed. Counting them by scanning is O(n) per `j`, O(n^2) overall, which is fine for n up to 1000.

For larger inputs the two counts can come from a Fenwick tree over the ranks of the ratings, giving O(n log n).

## Steps

1. For each `j` from 1 to `n - 2`:
2. Count `lessLeft` (ratings before `j` that are smaller) and `lessRight` (ratings after `j` that are smaller).
3. Derive `greaterLeft` and `greaterRight`.
4. Add `lessLeft * greaterRight + greaterLeft * lessRight`.

## Complexity

- **Time:** O(n^2).
- **Space:** O(1).

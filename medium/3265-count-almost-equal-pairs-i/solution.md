# 3265. Count Almost Equal Pairs I

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-almost-equal-pairs-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two numbers are "almost equal" when they become equal after swapping two digits inside one of them at most once (leading zeros are allowed after the swap). Count the index pairs `i < j` whose numbers are almost equal.

## Idea

Sort the numbers. For a pair, the swap can always be done in the larger number: if the two have the same length, a swap in either one is undone by the same swap in the other; if the smaller one is shorter, only a swap in the longer one can create the leading zero needed to match it. So walk the sorted list and, for each `x`, generate every value reachable from `x` with at most one swap (including `x` itself). Each of these values that was already seen forms valid pairs, as many as its count. A set removes repeats so a pair is not counted twice.

## Steps

1. Sort the array; keep a counter of numbers seen so far.
2. For each `x`: build the set of `x` and every value obtained by swapping two different digits of `x`.
3. Add the counter value of every number in that set to the answer, then count `x` as seen.

## Complexity

- **Time:** O(n log n + n * D^2) with `D` the number of digits (at most 7).
- **Space:** O(n + D^2).

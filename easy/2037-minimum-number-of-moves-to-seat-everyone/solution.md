# 2037. Minimum Number of Moves to Seat Everyone

**Difficulty:** Easy · **Tags:** Array, Greedy, Sorting, Counting Sort · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are as many seats as students, all on a number line. Moving one student by one unit costs one move. Find the fewest total moves so that every student sits in a different seat.

## Idea

Pair the smallest seat with the smallest student, the second smallest with the second smallest, and so on. If two pairs ever crossed (student `a < b` going to seats `s > t`), swapping their seats never increases the total distance, so an uncrossed (sorted) matching is optimal.

## Steps

1. Sort `seats` and `students`.
2. Sum `|seats[i] - students[i]|` over all `i`.

## Complexity

- **Time:** O(n log n) for sorting (counting sort gives O(n + range) since positions are small).
- **Space:** O(1) extra besides the sort (or O(n) for copies).

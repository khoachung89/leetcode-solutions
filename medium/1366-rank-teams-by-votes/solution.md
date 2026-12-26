# 1366. Rank Teams by Votes

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/rank-teams-by-votes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every voter ranks all teams (letters). Order the teams by how many first-place votes they got; break ties by second-place votes, then third, and so on; if two teams tie at every position, put the alphabetically smaller letter first.

## Idea

The rule is a lexicographic comparison of per-position vote counts. Give each team a vector `cnt[0..m-1]`, where `cnt[p]` is the number of voters who placed it at position `p`. Sorting teams by "vector descending, then letter ascending" is exactly the ranking. In Python that is a sort key of the negated vector plus the letter; in the other languages a comparator walks the positions until counts differ.

## Steps

1. For each vote and each position `p`, increment the count of team `vote[p]` at `p`.
2. Sort the teams of the first vote with the comparator: higher count at the first differing position first; if none differs, smaller letter first.
3. Join the sorted letters.

## Complexity

- **Time:** O(n * m + m^2 log m) for `n` votes of `m` teams (each comparison scans up to `m` counts).
- **Space:** O(m^2) for the counts (at most 26 x 26).

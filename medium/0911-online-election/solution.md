# 911. Online Election

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Design · [Problem on LeetCode](https://leetcode.com/problems/online-election/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Votes are given in time order: vote `i` goes to `persons[i]` at time `times[i]`. Build a class whose `q(t)` returns who was leading at time `t`, counting all votes cast at or before `t`. When two candidates are tied, the one who received the most recent vote among them leads.

## Idea

The leader can only change when a vote is cast, so precompute the leader right after each vote. Walk the votes once with a count per candidate: the new vote's candidate becomes the leader when their count is at least the current leader's count (`>=` gives ties to the most recent vote). A query then only has to find the last vote whose time is `<= t`, which is a binary search in the sorted `times` array.

## Steps

1. Constructor: keep a count map and the running leader; append the leader after each vote to `leaders`.
2. `q(t)`: binary search for the largest index `i` with `times[i] <= t`; return `leaders[i]`.

## Complexity

- **Time:** O(n) to build, O(log n) per query.
- **Space:** O(n) for the leaders and the counts.

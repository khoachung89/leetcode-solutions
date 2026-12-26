# 1450. Number of Students Doing Homework at a Given Time

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each student works on homework from `startTime[i]` to `endTime[i]`, both ends included. Count the students who are working at the moment `queryTime`.

## Idea

Student `i` is busy at `queryTime` exactly when `startTime[i] <= queryTime <= endTime[i]`. With a single query, checking every interval once is optimal: there is nothing to preprocess.

## Steps

1. Start a counter at 0.
2. For each student, add 1 if the query time lies inside their interval (ends included).
3. Return the counter.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

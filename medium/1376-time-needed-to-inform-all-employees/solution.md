# 1376. Time Needed to Inform All Employees

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/time-needed-to-inform-all-employees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A company forms a tree with the head at the root. Each manager needs a fixed number of minutes to pass news to all of their direct reports, who then pass it on. Find when the last employee hears the news.

## Idea

An employee hears the news at the sum of the `informTime` values of all managers on the path from the head down to them. The answer is the largest such path sum. Turning the `manager` array into child lists lets us walk the tree from the root once, carrying the arrival time. An explicit stack avoids deep recursion on a chain of up to 10^5 employees.

## Steps

1. Build `children[m]` for every manager `m`.
2. Push `(headID, 0)` onto a stack.
3. Pop `(emp, time)`, update the answer with `time`, and push every child with `time + informTime[emp]`.
4. When the stack is empty, return the largest time seen.

## Complexity

- **Time:** O(n), every employee is visited once.
- **Space:** O(n) for the child lists and the stack.

# 4020. Elevator Requests I

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/elevator-requests-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
An elevator starts on floor 0 and visits the requested floors in order, one floor per second; return the total travel time.

## Idea
Requests are served in the given order, so there is nothing to choose: the time is the sum of the distances between consecutive stops, starting from floor 0. Repeated floors cost nothing.

## Steps
1. Start at floor 0 with total 0.
2. For each request add `|request - current|` and move there.
3. Return the total.

## Complexity
- **Time:** O(len(requests)).
- **Space:** O(1).

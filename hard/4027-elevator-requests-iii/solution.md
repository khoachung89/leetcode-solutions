# 4027. Elevator Requests III

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Sorting, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/elevator-requests-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Requests appear on floors at given times; an elevator starting at `start` may move one floor per second or stay. Return the earliest time by which every request has been served (a request only counts once it has arrived).

## Idea
With at most 16 requests, try every order in which requests are fulfilled. In an optimal run, sort the requests by when they are served; between two consecutive ones the elevator needs at least their distance, and it can never serve a request before it arrives. So the time of the next request is `max(time + distance, arrival)`, and being somewhere earlier is never worse because the elevator can wait.

That gives a bitmask DP: `dp[mask][i]` is the earliest time to have served `mask` with `i` served last (the elevator on `floor[i]`). Transitions add one unserved request `j`. Passing through a floor on the way may serve it earlier, but that schedule is also covered by some order in the DP, so the minimum over `dp[full][i]` is exact.

## Steps
1. Initialise `dp[1 << i][i] = max(|start - floor[i]|, arrival[i])`.
2. For every mask and last request `i`, try each unserved `j`: `max(dp + |floor[i] - floor[j]|, arrival[j])`.
3. Return the minimum of `dp[full][i]`.

## Complexity
- **Time:** O(2^k * k^2).
- **Space:** O(2^k * k).

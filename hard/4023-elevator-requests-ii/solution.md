# 4023. Elevator Requests II

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/elevator-requests-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
An elevator on floor `start` must visit a set of distinct floors, moving one floor per second; each request costs the time at which it is reached. Minimise the total.

## Idea
Any floor the elevator passes is served at once, so after any moment the served floors form a contiguous interval around `start`, and the elevator stands at one of its ends. That is the classic "minimum latency on a line" structure: interval DP.

Sort the request floors together with `start`. A state is an interval `[l, r]` of these points that contains `start`, plus a side (left end or right end). Instead of tracking time, charge each second to every request still waiting: moving distance `d` while `w` requests are unserved adds `d * w` to the total. Extending the interval by one point to the left or right uses the distance from the current end. The final answer is the cheaper side of the full interval.

There are O(m^2) intervals with two sides and O(1) transitions each; iterating by interval length needs only two rows of storage.

## Steps
1. Collect `points = sorted(requests + [start])` (deduplicated) and prefix counts of real requests.
2. Start with the interval `[start, start]` at cost 0.
3. For each length, extend every interval left or right, adding `distance * waiting`.
4. Return the minimum over both sides of the full interval.

## Complexity
- **Time:** O(m^2) for m requests.
- **Space:** O(m).

# 4025. Minimize the Maximum Waiting Time at Synchronized Traffic Lights

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Cars arrive at given times at synchronised traffic lights with a common period and different green lengths; assign each car to a light so that the largest waiting time is as small as possible.

## Idea
For a car with phase `r = time mod period`, the wait is 0 if `r` is below the light's green length and `period - r` otherwise. The second value does not depend on the light, so a longer green light is never worse for any car: it can only turn a wait into no wait.

Hence every car should take the light with the longest green phase, and the answer is the largest `period - r` among cars with `r >= max(lights)` (0 if there are none). No search or sorting is needed.

## Steps
1. Let `g = max(lights)`.
2. For each arrival, compute `r = t mod period`; if `r >= g`, update the answer with `period - r`.
3. Return the answer.

## Complexity
- **Time:** O(len(lights) + len(arrivalTime)).
- **Space:** O(1).

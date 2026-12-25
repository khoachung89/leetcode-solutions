# 3635. Earliest Finish Time for Land and Water Rides II

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/earliest-finish-time-for-land-and-water-rides-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are land rides and water rides, each with an opening time and a duration. Ride one of each kind, in either order, starting each as soon as both the ride is open and the previous ride is over; return the earliest possible finishing time.

## Idea

Fix the order, say land first. Whatever water ride follows, its finish `max(landEnd, waterStart) + waterDuration` can only improve when `landEnd` is smaller. So the first ride should simply be the one with the earliest finish `start + duration`; then scan the second kind for the best follow-up. Do the same with water first and take the smaller result. No pairwise loop is needed, which matters with tens of thousands of rides.

## Steps

1. Compute the earliest land finish; for each water ride take `max(landEnd, start) + duration`; keep the minimum.
2. Repeat with the roles swapped.
3. Return the smaller of the two results.

## Complexity

- **Time:** O(n + m).
- **Space:** O(1).

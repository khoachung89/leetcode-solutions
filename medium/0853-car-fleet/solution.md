# 853. Car Fleet

**Difficulty:** Medium · **Tags:** Array, Stack, Sorting, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/car-fleet/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cars on a one-lane road drive toward the same target, each from its own start position at its own constant speed. A car can never pass the car in front; when it catches up it slows down and they move on together as one fleet. Count how many fleets reach the target.

## Idea

Look at the cars from the one nearest the target backwards. Each car's "free" arrival time is `(target - position) / speed`. The car right behind a fleet joins it if its free time is not later than the fleet's (it would catch up by the target at the latest), and then the fleet's arrival time is unchanged. If its free time is strictly later, nothing ahead can slow it down further, and it becomes the head of a new fleet. So we only need to compare each car's time with the time of the last fleet started: the answer is the number of times the arrival time strictly increases along this order.

Times are fractions; comparing `d1 / s1 > d2 / s2` as `d1 · s2 > d2 · s1` keeps it exact (the products are at most 10¹²).

## Steps

1. Sort the cars by position, largest first.
2. Keep the head fleet's distance and speed (start with time 0).
3. For each car: if its time is strictly greater than the head fleet's, count a new fleet and make it the head.
4. Return the count.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the sorted order.

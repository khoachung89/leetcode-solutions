# 2391. Minimum Amount of Time to Collect Garbage

**Difficulty:** Medium · **Tags:** Array, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Houses stand in a row and each holds some units of metal, paper and glass garbage. Three trucks, one per kind, start at the first house and drive forward; picking up a unit takes one minute and driving between neighbouring houses takes a given time. Return the total minutes all three trucks need.

## Idea

The cost splits into two independent parts. Pickup time does not depend on the route: every unit costs one minute, so it is simply the total number of characters. Driving time for one truck is the distance from house 0 to the last house that has its kind, because it never needs to go further and cannot skip anything before. With prefix sums of `travel`, each truck's driving cost is a single lookup.

## Steps

1. Add the length of every house string to the answer and record, for each kind, the last index where it appears (0 if never, which costs no travel).
2. Build `prefix[i]`, the travel time from house 0 to house `i`.
3. Add `prefix[last[kind]]` for each of the three kinds.

## Complexity

- **Time:** O(total characters + n).
- **Space:** O(n) for the prefix array (O(1) is possible by summing travel up to each last index on the fly).

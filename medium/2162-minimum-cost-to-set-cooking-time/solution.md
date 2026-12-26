# 2162. Minimum Cost to Set Cooking Time

**Difficulty:** Medium · **Tags:** Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-set-cooking-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A microwave reads up to four typed digits as `MMSS` (missing leading digits are zeros), and both parts may go up to 99. Moving the finger to a different digit has one cost, pressing has another, and the finger starts on a given digit. Find the cheapest way to enter a duration equal to a target number of seconds.

## Idea

A duration has very few readings: `m` minutes and `s = target - 60m` seconds, valid only when both are in `0..99`. At most two values of `m` qualify (the normal one, and one fewer minute with 60 more seconds). For each reading, the cheapest way to type it is the number `100m + s` without leading zeros: typing a leading zero only adds presses and maybe moves. Simulate the finger over those digits and keep the minimum.

## Steps

1. For `m` from 0 to 99, let `s = target - 60m`; skip if `s` is outside `0..99`.
2. Write `100m + s` as a decimal string (this drops leading zeros).
3. Walk its digits with the finger starting at `startAt`: add `moveCost` when the digit differs from the finger, then `pushCost`.
4. Return the smallest total.

## Complexity

- **Time:** O(1): at most 100 candidate minutes, at most 4 digits each.
- **Space:** O(1).

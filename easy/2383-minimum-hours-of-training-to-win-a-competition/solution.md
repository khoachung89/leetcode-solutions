# 2383. Minimum Hours of Training to Win a Competition

**Difficulty:** Easy · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-hours-of-training-to-win-a-competition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You face opponents in a fixed order. Beating one needs strictly more energy and strictly more experience than they have; you then lose their energy and gain their experience. Each training hour adds one point to either stat beforehand. Find the fewest hours needed to beat everyone.

## Idea

The two stats are independent. Energy only falls, so the hardest moment is the last fight: you need strictly more than the sum of all opponents' energy, which costs `max(0, sum + 1 - initialEnergy)` hours. Experience only rises, so walk the opponents in order and, whenever you are not strictly ahead, add exactly the missing points; training earlier instead of now gives the same total, so topping up just in time is optimal.

## Steps

1. `hours = max(0, sum(energy) + 1 - initialEnergy)`.
2. Set `exp = initialExperience`. For each opponent experience `e`: if `exp <= e`, add `e + 1 - exp` to `hours` and set `exp = e + 1`. Then `exp += e`.
3. Return `hours`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

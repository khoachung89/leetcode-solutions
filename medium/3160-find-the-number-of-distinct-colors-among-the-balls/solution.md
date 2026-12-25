# 3160. Find the Number of Distinct Colors Among the Balls

**Difficulty:** Medium · **Tags:** Array, Hash Table, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-number-of-distinct-colors-among-the-balls/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Balls start uncoloured. Each query paints one ball with a colour (replacing any earlier colour). After every query, report how many different colours are currently in use.

## Idea

Labels go up to 10^9, so arrays indexed by ball or colour are out; use two hash maps. `ballColor` remembers each ball's current colour, and `colorCount` counts how many balls carry each colour, keeping only positive counts. The number of distinct colours is then just the size of `colorCount`. Repainting a ball first takes one away from its old colour (deleting the key when it reaches 0), then adds one to the new colour.

## Steps

1. For each `[ball, color]`:
   - If the ball already has colour `old`, decrement `colorCount[old]` and delete it at 0.
   - Set `ballColor[ball] = color` and increment `colorCount[color]`.
   - Append `len(colorCount)`.
2. Return the list. (`limit` is not needed.)

## Complexity

- **Time:** O(q) on average.
- **Space:** O(q) for the two maps.

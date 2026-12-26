# 3502. Minimum Cost to Reach Every Position

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-reach-every-position/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You stand at the back of a line. Swapping with a person ahead costs that person's `cost`; swapping with someone behind you is free. For every position `i`, find the cheapest way to end up there.

## Idea

To reach position `i` you must at some point pay one person at a position `j <= i` to jump to `j`, after which you can drift back to `i` for free by swapping with people behind you. So the price of position `i` is the minimum of `cost[0..i]`: a running prefix minimum.

## Steps

1. Keep `best`, the smallest cost seen so far.
2. For each index, update `best` and write it to the answer.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.

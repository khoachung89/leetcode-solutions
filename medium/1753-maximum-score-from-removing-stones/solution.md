# 1753. Maximum Score From Removing Stones

**Difficulty:** Medium · **Tags:** Math, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-from-removing-stones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
There are three piles of stones. Each move takes one stone from two different non-empty piles and scores one point. Find the most points possible before fewer than two piles are non-empty.

## Idea
Each move uses two stones, so the score is at most `total / 2`. Sort the piles as `x <= y <= z`. If the biggest pile is at least as large as the other two together, every move must involve `z`, and we run out after `x + y` moves. Otherwise we can always pair the two largest piles and keep them balanced, so stones run out together and at most one stone is left: the answer is `(x + y + z) / 2` rounded down.

## Steps
1. Sort the three counts into `x <= y <= z`.
2. If `z >= x + y`, return `x + y`.
3. Otherwise return `(x + y + z) // 2`.

## Complexity
- **Time:** O(1).
- **Space:** O(1).

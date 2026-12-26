# 1550. Three Consecutive Odds

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/three-consecutive-odds/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an integer array has three odd numbers standing next to each other.

## Idea

Keep the length of the current streak of odd numbers. An even number resets it to zero; the moment it reaches three, the answer is yes.

## Steps

1. `run = 0`.
2. For each value: if it is odd, `run += 1`, otherwise `run = 0`.
3. If `run == 3`, return true.
4. After the loop return false.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

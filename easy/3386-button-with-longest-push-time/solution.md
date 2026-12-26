# 3386. Button with Longest Push Time

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/button-with-longest-push-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We get a log of button presses, each with the button's index and the moment it was pressed, ordered by time. A press "lasts" from the previous press (or from time 0 for the first one) until its own moment. Report the button behind the longest single press, preferring the smaller index on a tie.

## Idea

Each press's duration depends only on its own time and the time of the press right before it, so one pass that compares neighbours is enough. Keep the best (duration, index) seen so far and replace it when a longer press appears, or an equally long one from a smaller index.

## Steps

1. Start with the first event: its duration is its own time.
2. For every later event `k`, duration = `time[k] - time[k - 1]`.
3. Update the answer if the duration is larger, or equal with a smaller index.
4. Return the stored index.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

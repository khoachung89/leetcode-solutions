# 933. Number of Recent Calls

**Difficulty:** Easy · **Tags:** Design, Queue, Data Stream · [Problem on LeetCode](https://leetcode.com/problems/number-of-recent-calls/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a counter that receives request times in increasing order and, after each one, reports how many requests (including the new one) fall in the last 3000 milliseconds, both ends included.

## Idea

Since times only grow, a request that has dropped out of the window can never come back into it. Keep the requests in a queue: new ones go to the back, and expired ones are always at the front, so they can be removed there.

## Steps

1. Push the new time `t` to the back of the queue.
2. While the front is smaller than `t - 3000`, pop it.
3. Return the queue's size.

(The JavaScript and TypeScript versions use an array with a moving head index instead of shifting the array.)

## Complexity

- **Time:** O(1) amortized per call; every time is pushed and popped at most once.
- **Space:** O(w), where w is the largest number of requests within one window (at most 3001 because times are distinct).

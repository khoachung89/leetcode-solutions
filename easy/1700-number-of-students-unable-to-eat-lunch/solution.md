# 1700. Number of Students Unable to Eat Lunch

**Difficulty:** Easy · **Tags:** Array, Stack, Queue, Simulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Students in a queue each prefer one of two sandwich types, and the sandwiches form a stack. The front student takes the top sandwich if it matches, otherwise goes to the back of the queue. This stops when nobody in the queue wants the top sandwich. Return how many students are left hungry.

## Idea

The queue keeps rotating, so every remaining student eventually reaches the front. The top sandwich is therefore eaten if and only if **some** remaining student wants that type; the order of the queue never matters. Count how many students want each type and walk down the stack: the first sandwich whose type has a count of zero blocks everything, and every sandwich from there on (one per hungry student) is left.

## Steps

1. Count students preferring type 0 and type 1.
2. For each sandwich from the top: if its type's count is 0, return the number of sandwiches still in the stack; otherwise decrement that count.
3. If every sandwich is eaten, return 0.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

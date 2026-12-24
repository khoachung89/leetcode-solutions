# 1944. Number of Visible People in a Queue

**Difficulty:** Hard · **Tags:** Array, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/number-of-visible-people-in-a-queue/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

People with distinct heights stand in a line, all facing right. One person sees another further right when everybody standing between them is shorter than both. For each person, count how many people they see.

## Idea

Scan from the right and keep a stack of the people who could still be seen by someone further left. A person hidden behind someone taller and closer can never be seen from the left again, so the stack only keeps a strictly decreasing run of heights (bottom tallest, top nearest).

When person `i` with height `h` arrives:

- Every stack entry shorter than `h` is visible to `i` (nobody between them is taller, because anyone taller would have removed it). Pop them and count them: after `i` they are hidden for everyone further left.
- If the stack is not empty afterwards, its top is the first person taller than `i`, also visible. `i` cannot see past that person, because everyone beyond is hidden by them.

Then push `h`.

## Steps

1. Walk `i` from `n - 1` down to `0` with an empty stack.
2. Pop while the top is shorter than `heights[i]`, counting pops.
3. Add one if the stack is still non-empty.
4. Store the count, push `heights[i]`.

## Complexity

- **Time:** O(n): each height is pushed and popped at most once.
- **Space:** O(n) for the stack.

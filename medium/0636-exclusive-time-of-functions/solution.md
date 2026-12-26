# 636. Exclusive Time of Functions

**Difficulty:** Medium · **Tags:** Array, Stack · [Problem on LeetCode](https://leetcode.com/problems/exclusive-time-of-functions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A single-threaded CPU writes a log line whenever a function starts or ends. For each function id, report how many time units the CPU spent running that function itself, not counting time spent in the functions it called.

## Idea

Only the function on top of the call stack is running. Keep a pointer `prev` to the first time unit that has not been charged yet. Every log line closes a slice of time that belongs to whatever is on top of the stack right before the line is processed.

The only subtlety is the time convention: a start at `t` means the unit `t` already belongs to the new function, while an end at `t` means the unit `t` still belongs to the ending function.

## Steps

1. Keep a stack of function ids, a result array, and `prev = 0`.
2. For `id:start:t`: if the stack is not empty, add `t - prev` to the top function. Push `id` and set `prev = t`.
3. For `id:end:t`: pop the top function and add `t - prev + 1` to it. Set `prev = t + 1`.
4. Return the result array.

## Complexity

- **Time:** O(L) for L log lines (parsing included).
- **Space:** O(L) for the stack in the worst case of deep nesting.

# 402. Remove K Digits

**Difficulty:** Medium · **Tags:** String, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/remove-k-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete exactly `k` digits from a decimal string so that the number left is as small as possible, and return it without leading zeros (`"0"` if nothing is left).

## Idea

A number is decided by its leftmost digits first. Whenever a digit is followed by a smaller one, deleting the larger digit makes the number smaller at the earliest possible position. Scanning left to right with a stack, we pop every top digit that is larger than the incoming digit while deletions remain. The stack stays non-decreasing; if deletions are left at the end, the largest digits are now at the tail, so we cut them off.

## Steps

1. Keep a stack of kept digits.
2. For each digit `c`: while `k > 0` and the top is greater than `c`, pop and decrement `k`. Push `c`.
3. Drop the last `k` digits if any deletions remain.
4. Strip leading zeros; return `"0"` if the result is empty.

## Complexity

- **Time:** O(n), each digit is pushed and popped at most once.
- **Space:** O(n) for the stack.

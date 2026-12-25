# 3542. Minimum Operations to Convert All Elements to Zero

**Difficulty:** Medium · **Tags:** Array, Hash Table, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-convert-all-elements-to-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation picks a subarray and turns every copy of that subarray's smallest value into 0. Return the fewest operations that make the whole array of non-negative integers zero.

## Idea

One operation can clear two equal values `v` together only if no smaller value lies between them: a smaller value inside the chosen subarray would be the minimum instead. Zeros count too, since a 0 between them makes 0 the minimum. Larger values between them do no harm.

So the count is: for every positive value `x` at position `i`, it needs a new operation unless an earlier copy of `x` exists with nothing smaller in between. A monotonic stack answers this in one pass. Keep a stack of strictly increasing values; when `x` arrives, pop everything larger (those values can no longer join anything to the right of `x`, because `x` is smaller and sits in between). If the top now equals `x`, the earlier copy reaches `x` and shares its operation. Otherwise `x` starts a new operation and is pushed. Zeros pop everything above them and are never counted.

## Steps

1. `ops = 0`, empty stack.
2. For each `x`: pop while the top is greater than `x`.
3. If `x > 0` and the stack is empty or its top is smaller than `x`, increment `ops` and push `x`.
4. Return `ops`.

## Complexity

- **Time:** O(n), each value is pushed and popped at most once.
- **Space:** O(n) for the stack.

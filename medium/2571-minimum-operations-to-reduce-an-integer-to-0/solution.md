# 2571. Minimum Operations to Reduce an Integer to 0

**Difficulty:** Medium · **Tags:** Dynamic Programming, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
In one move you may add or subtract any power of two. Find the fewest moves that turn a positive integer `n` into 0.

## Idea
Look at the binary form from the lowest bit. An isolated 1 costs one subtraction. A run of two or more consecutive 1s is cheaper to handle by adding 1 at its lowest position: the carry wipes the whole run and leaves a single 1 just above it (which may merge with the next run). So scan the bits from the bottom: when the current bit is 1, check the next bit as well. If both are 1, add 1; otherwise subtract 1. Each such action is one move; then shift right.

## Steps
1. `ops = 0`.
2. While `n > 0`: if the lowest bit is 1, then if the two lowest bits are `11` do `n += 1`, else `n -= 1`, and count one move.
3. Shift `n` right by one and repeat.
4. Return `ops`.

## Complexity
- **Time:** O(log n), one step per bit (a carry adds at most one bit).
- **Space:** O(1).

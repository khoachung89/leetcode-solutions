# 3158. Find the XOR of Numbers Which Appear Twice

**Difficulty:** Easy · **Tags:** Array, Hash Table, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-xor-of-numbers-which-appear-twice/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every value occurs once or twice. Return the XOR of all values that occur twice, or 0 if none does.

## Idea

Keep a set of values seen so far. The moment a value is met a second time it is a duplicate: XOR it into the answer. Starting from 0 also covers the "no duplicates" case, since XOR with nothing leaves 0.

## Steps

1. `result = 0`, `seen = {}`.
2. For each `x`: if `x` is in `seen`, `result ^= x`; otherwise add it.
3. Return `result`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set (a 51-slot boolean array also works because values are small).

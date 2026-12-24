# 895. Maximum Frequency Stack

**Difficulty:** Hard · **Tags:** Hash Table, Stack, Design, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/maximum-frequency-stack/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a stack-like structure whose `pop` removes and returns the value that currently occurs most often; among equally frequent values it takes the one pushed most recently. `push` adds a value.

## Idea

Think of each copy of a value as living on a "level": the first copy of `5` is on level 1, the second on level 2, and so on. Keep one ordinary stack per level. Pushing a value whose count becomes `f` puts it on stack `f`. The most frequent values are exactly those present on the highest non-empty level, and the top of that stack is the most recently pushed of them. Popping it lowers that value's count by one, and its lower copies are still waiting on the lower levels in the right order. No sorting or heap is needed: every operation is O(1).

## Steps

1. Keep `freq` (value to count), `group[f]` (a stack per level) and `maxFreq`.
2. `push(v)`: increase `freq[v]` to `f`, raise `maxFreq` if `f` is larger, push `v` onto `group[f]`.
3. `pop()`: pop `v` from `group[maxFreq]`, decrease `freq[v]`; if that stack is now empty, decrease `maxFreq`. Return `v`.

## Complexity

- **Time:** O(1) per operation.
- **Space:** O(n) for n pushed values (each copy sits on exactly one level stack).

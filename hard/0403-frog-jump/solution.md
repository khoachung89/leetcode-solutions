# 403. Frog Jump

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/frog-jump/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A frog starts on the first stone of a river (stones at sorted positions) and its first jump has length 1. After a jump of length `k`, the next jump must be `k - 1`, `k` or `k + 1` and must land on a stone, never moving backwards. Decide whether the frog can reach the last stone.

## Idea

The position alone is not a state: what the frog can do next also depends on the length of the jump that brought it there. So the state is the pair (stone, last jump). For every stone keep the set of jump lengths that can arrive at it. Stones are sorted and jumps only go forward, so processing stones from left to right visits every state after all of its predecessors, which makes this a forward DP. A jump length can never exceed the stone's index, so each set holds at most `n` values.

## Steps

1. Map every stone position to an empty set; put `0` in the first stone's set (so the first jump is `0 + 1`).
2. For each stone `s` in order and each `k` in its set, try `step` in `k - 1`, `k`, `k + 1`.
3. If `step > 0` and `s + step` is a stone, add `step` to that stone's set; return true when it is the last stone.
4. If nothing reaches the last stone, return true only when there is a single stone.

## Complexity

- **Time:** O(n²): at most `n` jump lengths per stone, three moves each.
- **Space:** O(n²) for the sets in the worst case.

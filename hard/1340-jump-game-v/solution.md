# 1340. Jump Game V

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/jump-game-v/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each index is a bar of some height. From a bar you may jump up to `d` positions left or right, but only down to a strictly lower bar, and only if every bar you fly over is also lower than where you start. Find the most indices one path can visit, starting anywhere.

## Idea

Every jump goes to a strictly lower bar, so the jump graph has no cycles: height is a topological order. Let `dp[i]` be the longest path starting at `i`. Then `dp[i] = 1 + max(dp[j])` over the bars `j` reachable from `i`, all of which are lower. Processing indices in increasing height means every `dp[j]` is final before `i` needs it.

Reachable bars from `i` are found by walking left and right, at most `d` steps each way, and stopping at the first bar that is not lower than `arr[i]` (it blocks everything behind it).

## Steps

1. Set `dp[i] = 1` for every index.
2. Sort the indices by height.
3. For each index `i` in that order, walk `j = i - 1, i - 2, ...` and `j = i + 1, i + 2, ...` while `j` is inside the array, within distance `d`, and `arr[j] < arr[i]`; update `dp[i] = max(dp[i], dp[j] + 1)`.
4. Return the largest `dp[i]`.

## Complexity

- **Time:** O(n log n + n·d): the sort, then at most `2d` neighbours per index.
- **Space:** O(n) for `dp` and the sorted index list.

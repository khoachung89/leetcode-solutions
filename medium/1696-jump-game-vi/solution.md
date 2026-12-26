# 1696. Jump Game VI

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Queue, Heap (Priority Queue), Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/jump-game-vi/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start at index 0 and reach the last index of an array, jumping forward between 1 and `k` steps each time. Your score is the sum of the values at every index you land on (including both ends). Return the maximum score.

## Idea

Let `dp[i]` be the best score of a path that ends at `i`. Then `dp[i] = nums[i] + max(dp[i-k..i-1])`. Computed directly that is O(nk), too slow. The inner part is a **sliding-window maximum**, so keep a deque of indices whose `dp` values strictly decrease from front to back:

- the front is the best index still in range; drop it once it falls more than `k` behind;
- before pushing `i`, pop from the back every index whose `dp` is `<= dp[i]`: it is older and not better, so it can never be the maximum again.

## Steps

1. `dp[0] = nums[0]`; the deque holds `[0]`.
2. For `i = 1..n-1`: drop the front if it is `< i - k`; set `dp[i] = nums[i] + dp[front]`; pop dominated indices from the back; push `i`.
3. Return `dp[n-1]`.

## Complexity

- **Time:** O(n): every index is pushed and popped at most once.
- **Space:** O(n) for `dp` and the deque.

# 1425. Constrained Subsequence Sum

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/constrained-subsequence-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose a non-empty subsequence of an integer array such that any two consecutive chosen indices are at most `k` apart, and return the largest possible sum.

## Idea

Let `dp[i]` be the best sum of a valid subsequence whose last pick is `i`. Its previous pick (if any) lies in `i-k .. i-1`, and we only take one if it helps:

`dp[i] = nums[i] + max(0, max(dp[i-k .. i-1]))`

The inner maximum is a sliding-window maximum over the dp values, which a **monotonic deque** maintains in amortised O(1): keep indices whose dp values decrease from front to back, drop the front when it leaves the window, and drop back entries whose dp is not larger than the new one (they can never win again, because the new index is both newer and at least as good).

## Steps

1. Walk `i = 0 .. n - 1` with an empty deque and `best = nums[0]`.
2. Pop the front if its index is below `i - k`.
3. `dp[i] = nums[i] + max(0, dp[front])` (just `nums[i]` when the deque is empty); update `best`.
4. Pop from the back while `dp[back] <= dp[i]`, then push `i`.
5. Return `best`. With all values negative this is the single largest element.

## Complexity

- **Time:** O(n), each index enters and leaves the deque once.
- **Space:** O(n) for `dp` and the deque.

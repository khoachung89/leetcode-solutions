# 3420. Count Non-Decreasing Subarrays After K Operations

**Difficulty:** Hard · **Tags:** Array, Stack, Segment Tree, Queue, Sliding Window, Monotonic Stack, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/count-non-decreasing-subarrays-after-k-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every subarray separately, we may spend up to `k` unit increments on its elements. Count the subarrays that can be turned into a non-decreasing sequence this way.

## Idea

The cheapest way to fix a subarray raises every element to the running maximum seen so far, so its cost is the sum of `prefixMax(i) - nums[i]`. Shrinking a subarray from either end never increases that cost, so for each left end `l` the valid right ends form a prefix `l..r(l)`, and `r(l)` never increases as `l` moves left. That is a two-pointer sweep with `l` going from right to left.

The hard part is keeping the cost up to date:

- **Adding `nums[l]` on the left.** It becomes the prefix maximum of every following position whose current prefix maximum is `<= nums[l]`. Keep the window as a deque of blocks `(value, length)`, from left to right, where every position in a block has that value as its prefix maximum. Block values strictly increase from front to back. Pop blocks from the front while their value is `<= nums[l]`; each adds `(nums[l] - value) * length` to the cost, and they merge into a new front block.
- **Removing `nums[r]` on the right.** Its prefix maximum is the value of the last block, so the cost drops by `value - nums[r]`; shorten that block by one and drop it if it becomes empty.

Each block is pushed and popped at most once and `r` only moves left, so everything is amortized O(1).

## Steps

1. `r = n - 1`, `cost = 0`, empty deque.
2. For `l` from `n - 1` down to 0: merge front blocks dominated by `nums[l]` (adding their cost), push the new block; while `cost > k`, remove position `r` from the back block and decrement `r`; add `r - l + 1` to the answer.
3. Return the answer.

## Complexity

- **Time:** O(n) amortized.
- **Space:** O(n).

The cost can reach about `10^14` and the count about `5 * 10^9`, so C# uses `long`.

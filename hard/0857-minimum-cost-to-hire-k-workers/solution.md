# 857. Minimum Cost to Hire K Workers

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-hire-k-workers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each worker has a quality and a minimum wage. We must pick exactly `k` of them and pay each one an amount proportional to their quality, never below their own minimum. Return the smallest possible total payment.

## Idea

Inside one hired group everybody is paid at the same rate `r` per unit of quality, and the rate must satisfy every member's minimum, so `r` is the largest `wage / quality` ratio in the group. The cost is then `r * (sum of qualities)`.

Fix which worker has the largest ratio (the "captain"). Every other member must have a ratio no larger, and to make the cost small we want the `k - 1` (plus the captain, `k` in all) smallest qualities among those workers. So:

- Sort workers by ratio. When we reach worker `i`, every earlier worker is a valid companion.
- Keep a max-heap of the qualities seen so far, trimmed to the `k` smallest, together with their sum.
- If the heap holds `k` qualities, `sum * ratio_i` is a candidate. If the captain itself was just popped, the candidate is never better than an earlier one (same group, larger rate), so no special case is needed.

## Steps

1. Pair every worker's quality and wage and sort by `wage / quality`.
2. For each worker in that order: push its quality on the max-heap and add it to `total`.
3. If the heap has more than `k` items, pop the largest quality and subtract it from `total`.
4. If the heap has exactly `k` items, update `best = min(best, total * wage / quality)`.
5. Return `best`.

## Complexity

- **Time:** O(n log n) for the sort and heap operations.
- **Space:** O(n) for the sorted order and the heap.

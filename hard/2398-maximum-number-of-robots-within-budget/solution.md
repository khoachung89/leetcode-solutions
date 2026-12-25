# 2398. Maximum Number of Robots Within Budget

**Difficulty:** Hard · **Tags:** Array, Binary Search, Queue, Sliding Window, Heap (Priority Queue), Prefix Sum, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-robots-within-budget/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each robot has a charge time and a running cost. Running a group of `k` consecutive robots costs the largest charge time in the group plus `k` times the sum of their running costs. Return the largest `k` for which some consecutive group stays within the budget (0 if none does).

## Idea

The cost of a window only grows when the window grows: the maximum cannot drop, `k` rises and the sum rises (all values are positive). So if a window is too expensive, every window that contains it is too, and a sliding window with two pointers works: extend on the right, shrink on the left while over budget.

What remains is keeping the window maximum up to date as both ends move. A monotonic deque does it in amortised O(1): it stores indices whose charge times decrease from front to back. A new index first removes the smaller or equal values from the back (they can never be the maximum again), the front is the current maximum, and when `left` passes the front index it is dropped. A running sum gives the cost part.

## Steps

1. Keep `left = 0`, an empty deque and `runSum = 0`.
2. For each `right`: pop deque entries from the back while their charge is `<= chargeTimes[right]`, push `right`, add `runningCosts[right]` to `runSum`.
3. While `chargeTimes[front] + (right - left + 1) * runSum > budget`: if the front index equals `left` pop it, subtract `runningCosts[left]`, and move `left` forward.
4. Update the answer with `right - left + 1`.

The cost can reach about 2.5 * 10^14, so C# uses `long` (JS numbers are still exact).

## Complexity

- **Time:** O(n), every index enters and leaves the deque and the window at most once.
- **Space:** O(n) for the deque.

# 2462. Total Cost to Hire K Workers

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/total-cost-to-hire-k-workers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Workers stand in a row with hiring costs. In each of `k` rounds you may only choose among the first `candidates` and the last `candidates` workers still in the row; hire the cheapest of them (the lower index wins a tie) and remove them. Return the total cost of the `k` hires.

## Idea

The pool of eligible workers changes by one per round: the hired worker leaves, and the next unseen worker from the same end (left or right) joins. A min-heap keyed by `(cost, index)` gives the cheapest with the correct tie-break. Two pointers `lo` and `hi` mark the next unseen worker on each side; once they cross, every remaining worker is already in the heap and nothing more is added. Left-side entries always have index `< lo` and right-side entries index `> hi`, so the popped index tells which side to refill.

## Steps

1. Push up to `candidates` workers from the left (advancing `lo`), then up to `candidates` from the right (moving `hi` down), never letting the pointers cross.
2. Repeat `k` times: pop the cheapest `(cost, index)` and add the cost.
3. If `lo <= hi`, push `lo` (and advance it) when the popped index was `< lo`, otherwise push `hi` (and move it down).
4. Return the total as a 64-bit integer.

## Complexity

- **Time:** O((candidates + k) log candidates).
- **Space:** O(candidates) for the heap.

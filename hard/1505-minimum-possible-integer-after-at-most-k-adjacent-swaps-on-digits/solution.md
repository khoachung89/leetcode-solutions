# 1505. Minimum Possible Integer After at Most K Adjacent Swaps On Digits

**Difficulty:** Hard · **Tags:** String, Greedy, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of digits may be changed by swapping two neighbouring digits, at most `k` times. Return the smallest string (compared as a number, leading zeros allowed) that can be reached.

## Idea

Build the answer from the left. The first digit should be as small as possible, so try `0`, `1`, ... and take the first digit value whose **leftmost** remaining occurrence can be pulled to the front within the budget. Pulling a digit to the front costs one swap per digit still standing before it, and it does not change the relative order of the others, so the remaining digits behave like a fresh problem with budget `k - cost`. Taking the leftmost occurrence of a value is always best: it is the cheapest and leaves the other copies where they were.

The cost of a digit at original position `pos` is `pos` minus the number of positions before it that were already moved out. A Fenwick tree over original positions answers that prefix count and records each move in O(log n).

## Steps

1. Put the positions of each digit value `0..9` into a queue, left to right.
2. Repeat `n` times: for `d = 0..9`, if the queue of `d` is not empty, let `pos` be its front and `cost = pos - movedBefore(pos)`.
   The first `d` with `cost <= k` wins: subtract `cost` from `k`, pop `pos`, mark it in the Fenwick tree and append `d` to the answer.
3. Return the answer.

Some digit always has cost 0 (the first one still standing), so each round picks something.

## Complexity

- **Time:** O(10 · n log n).
- **Space:** O(n) for the queues and the Fenwick tree.

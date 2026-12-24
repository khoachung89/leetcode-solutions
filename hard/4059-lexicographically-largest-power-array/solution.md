# 4059. Lexicographically Largest Power Array

**Difficulty:** Hard · **Tags:** Array, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/lexicographically-largest-power-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Arrange the numbers (all below 2^15) in some order. For each bit from 14 down to 0, record how long the leading run of numbers having that bit is. Choose the order that makes this list of 15 run lengths lexicographically largest, and return the list.

## Idea
Lexicographic order means: first make the run for bit 14 as long as possible, then, among the orders that achieve that, make the run for bit 13 as long as possible, and so on. Sorting in descending order is not enough: for `[11, 1, 6, 9, 13]` the best order is `13, 11, 9, 1, 6`, because after the numbers with bit 3 the remaining two should put `1` (which has bit 0) before `6`.

Keep the set of still-optimal orders as an ordered sequence of **blocks**: the blocks must appear in this order, but inside a block any order is fine. Initially there is one block with everything. For bit `b`, walk the blocks from the front:
- if every number of the block has bit `b`, the run passes through the whole block;
- otherwise the run ends inside this block, right after the numbers of the block that have the bit. To achieve that maximum, those numbers must come first, so the block is split into "has bit `b`" followed by "lacks bit `b`" (no split if none has it).

The maximum for bit `b` is reached exactly by the orders compatible with the refined blocks, so each step keeps all optimal orders and the greedy is exact.

## Steps
1. `blocks = [all numbers]`.
2. For `b = 14` down to `0`: scan blocks, adding the full size of blocks where every number has bit `b`; at the first block where some number lacks it, add the count of those having it, split the block if that count is positive, and stop. Record the run length.
3. Return the 15 recorded lengths.

## Complexity
- **Time:** O(15 * n) plus the cost of list splits (at most n blocks).
- **Space:** O(n).

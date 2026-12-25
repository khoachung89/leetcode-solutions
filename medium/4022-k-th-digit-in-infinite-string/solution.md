# 4022. K-th Digit in Infinite String

**Difficulty:** Medium · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/k-th-digit-in-infinite-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
The positive integers are written one after another, but every odd block of ten (`10b..10b+9` with `b` odd) is written in decreasing order; return the `k`-th digit (1-indexed).

## Idea
Blocks start at multiples of ten, so a block never mixes numbers of different lengths. The `d`-digit numbers therefore still occupy one contiguous stretch of `9 * 10^(d-1) * d` digits, exactly as in the plain sequence (problem 400); only their order inside each block changes.

So skip whole length groups to find `d` and the 0-based offset `pos` inside the group. The `pos // d`-th number of the group would be `10^(d-1) + pos // d` if every block ran upwards; its block is that number divided by 10. If the block is odd, mirror the last digit (`x -> 9 - x`) to get the number actually written there. The answer is digit `pos % d` of that number.

## Steps
1. Subtract `d * 9 * 10^(d-1)` digits for `d = 1, 2, ...` while `k` is larger.
2. Compute the upward number `first + (k-1) // d` and its block.
3. If the block is odd, replace the number by `10 * block + 9 - number % 10`.
4. Return its digit at index `(k-1) % d`.

## Complexity
- **Time:** O(log k).
- **Space:** O(1).

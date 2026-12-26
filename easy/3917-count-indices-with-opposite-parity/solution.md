# 3917. Count Indices With Opposite Parity

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/count-indices-with-opposite-parity/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For every position, count the later positions whose value has the other parity (one even, one odd).

## Idea
Only the parity of the later values matters, so walk from the right and keep two counters: how many even and how many odd values have been passed. The answer at `i` is the counter of the parity opposite to `nums[i]`, read before adding `nums[i]` itself.

## Steps
1. `seen = [0, 0]` (even, odd).
2. For `i` from `n - 1` down to 0: `p = nums[i] % 2`, `answer[i] = seen[1 - p]`, then `seen[p] += 1`.

## Complexity
- **Time:** O(n).
- **Space:** O(1) besides the answer.

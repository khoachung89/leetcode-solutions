# 3181. Maximum Total Reward Using Operations II

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-total-reward-using-operations-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same task as 3180: add rewards one at a time, each only when it is strictly larger than the total so far, and maximise the final total. Here both the number of rewards and their values are 25 times larger, so a plain boolean DP over totals is too slow.

## Idea

If a set of rewards can be collected in some order, it can be collected in increasing order (each value must beat the sum of the smaller ones taken before it anyway), and equal values can never both be taken. So sort the distinct values and decide for each, in order, whether to take it: value `v` may be added to a running total `s` only if `s < v`.

This is a reachability DP over totals: `reach[s]` says total `s` is achievable. For each `v`, every reachable `s < v` makes `s + v` reachable. The final total is below `2 · max` (the last value taken exceeds everything before it), so the table has at most `2 · max` entries, and the answer is the largest reachable total.

Doing this with booleans costs O(n · max). Storing `reach` as a bitset makes the update one word-level operation: take the bits below `v`, shift them up by `v` and OR them back in. That is 32 or 64 totals per machine operation (Python uses its big integers directly: `dp |= (dp & ((1 << v) - 1)) << v`). Bits below `v` land at `v` and above, so copying words from the top down never reads a word already written in this round.

## Steps

1. Sort the distinct values; `reach` has only bit 0 set.
2. For each `v`: OR `(reach & mask of bits below v) << v` into `reach`.
3. Return the index of the highest set bit.

## Complexity

- **Time:** O(n log n + d · max / w), with `d` distinct values and word size `w` (32 or 64).
- **Space:** O(max / w) words.

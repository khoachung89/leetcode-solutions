# 1850. Minimum Adjacent Swaps to Reach the Kth Smallest Number

**Difficulty:** Medium · **Tags:** Two Pointers, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the rearrangements of a digit string that are larger than it, take the k-th smallest. Return how many swaps of neighbouring digits turn the original string into that one.

## Idea

The problem splits into two known pieces.

1. **Find the target.** The "next permutation" step gives the smallest rearrangement larger than the current one; applying it `k` times gives the k-th wonderful number (`k <= 1000`, so this is cheap).
2. **Count adjacent swaps.** Fill the target left to right. For position `i`, bring the nearest copy of `target[i]` (the first one at or after `i`) to `i` by swapping it left; that costs its distance. Choosing the nearest copy is optimal because equal digits never need to cross each other: crossing two equal digits only wastes swaps.

## Steps

1. Copy `num` into `target` and run next permutation on it `k` times: find the rightmost `i` with `a[i] < a[i+1]`, swap `a[i]` with the rightmost larger digit after it, reverse the suffix after `i`.
2. Walk `i` from left to right over a working copy `cur` of `num`. Find the first `j >= i` with `cur[j] == target[i]`.
3. Swap it left one step at a time until it reaches `i`, adding `j - i` to the answer.

## Complexity

- **Time:** O(k·n + n^2) for a string of length n.
- **Space:** O(n).

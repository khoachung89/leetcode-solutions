# 978. Longest Turbulent Subarray

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/longest-turbulent-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A subarray is turbulent when the comparison between neighbours keeps flipping: bigger, smaller, bigger, ... (or the other way round), with no equal neighbours. Return the length of the longest turbulent subarray.

## Idea

Look at what a turbulent subarray ending at index `i` needs: its last step either goes up or goes down, and the step before must go the opposite way. So keep two numbers for the current index:

- `up`: longest turbulent subarray ending at `i` whose last step goes up (`arr[i-1] < arr[i]`);
- `down`: the same with the last step going down.

If `arr[i] > arr[i-1]`, the step is up, so it extends a subarray whose last step was down: `up = down + 1`, and `down` resets to 1. A down step is symmetric. An equal pair breaks everything: both reset to 1. A single element is turbulent on its own, which is why the minimum is 1. The answer is the largest value seen.

## Steps

1. `up = down = best = 1`.
2. For each `i >= 1`: apply the three cases above (using the old values on the right-hand side), then update `best`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

# 2449. Minimum Number of Operations to Make Arrays Similar

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-arrays-similar/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation picks two different indexes, adds 2 to one element and subtracts 2 from the other. Return the fewest operations that turn `nums` into an array with the same multiset of values as `target` (order does not matter). The input guarantees this is possible.

## Idea

Adding or subtracting 2 never changes parity, so odd values must become odd values and even values even ones. Within one parity class, the cheapest matching between current and wanted values pairs them in sorted order (pairing sorted lists minimises the sum of absolute differences, an exchange argument).

Let `D` be the sum of `|a - b|` over all matched pairs. One operation lowers one element by 2 and raises another by 2, so it reduces `D` by at most 4. It can always achieve exactly 4: the total amount to raise equals the total amount to lower (the sums match), so there is always an element still too high and one still too low. Hence the answer is `D / 4`.

## Steps

1. Split `nums` and `target` into odd and even values, and sort each list.
2. Add up `|a - b|` over the paired odd lists and the paired even lists (64-bit).
3. Return that sum divided by 4.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n).

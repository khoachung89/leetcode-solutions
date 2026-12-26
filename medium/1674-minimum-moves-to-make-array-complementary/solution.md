# 1674. Minimum Moves to Make Array Complementary

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-make-array-complementary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array has even length, and element `i` is paired with element `n - 1 - i`. In one move any element may be replaced by a value from `1` to `limit`. Find the fewest moves after which every pair has the same sum.

## Idea

Try every possible common sum `s` from `2` to `2 * limit` and count the moves it needs. For one pair `(a, b)` with `lo = min(a, b)`, `hi = max(a, b)` the cost as a function of `s` has only three levels:

- `0` moves when `s == a + b`;
- `1` move when `s` is in `[lo + 1, hi + limit]` (change one element: keep `lo` and set the other anywhere in `1..limit`, or keep `hi`);
- `2` moves for every other `s` (change both).

So each pair adds a step function to the cost curve, made of a few range updates. A difference array applies each range update in O(1), and one prefix-sum sweep yields the total cost for every `s`; the answer is the minimum.

## Steps

1. Make `diff` of size `2 * limit + 2`.
2. For each pair `(a, b)`: `diff[2] += 2`, `diff[lo + 1] -= 1`, `diff[a + b] -= 1`, `diff[a + b + 1] += 1`, `diff[hi + limit + 1] += 1`.
3. Sweep `s` from `2` to `2 * limit`, keep a running sum of `diff`, and track its minimum.
4. Return that minimum.

## Complexity

- **Time:** O(n + limit): one pass over the pairs and one sweep over the sums.
- **Space:** O(limit) for the difference array.

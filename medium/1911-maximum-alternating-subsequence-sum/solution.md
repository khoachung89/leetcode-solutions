# 1911. Maximum Alternating Subsequence Sum

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-alternating-subsequence-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose a subsequence (keeping the original order) and score it as `first - second + third - fourth + ...`. Return the highest score any non-empty subsequence can reach.

## Idea

When we scan the array, the only thing that matters about the subsequence picked so far is its best score and whether the **next** pick would be added or subtracted. That gives two states:

- `even`: best score of a subsequence whose last pick was added (odd length), so the next pick is subtracted;
- `odd`: best score of a subsequence whose last pick was subtracted, or the empty one, so the next pick is added.

For each value `x` we either skip it (state unchanged) or pick it: `even = max(even, odd + x)` and `odd = max(odd, even - x)`, both computed from the previous values. Ending on a subtraction never helps, so the answer is `even`.

Equivalently, the answer is `nums[0]` plus the sum of every positive rise `nums[i] - nums[i-1]` (buying low and selling high, as in stock problems).

## Steps

1. Start with `even = 0`, `odd = 0`.
2. For each `x`, update both states from their previous values.
3. Return `even`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

The score can exceed 2^31 (up to about 5 * 10^9), so C# uses `long`.

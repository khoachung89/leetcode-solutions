# 1815. Maximum Number of Groups Getting Fresh Donuts

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Memoization, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Donuts are baked in batches of a fixed size and served in order; a group is happy only if its first donut comes from a fresh batch, meaning the total served before it is a multiple of the batch size. Choose the order of the groups to maximize the number of happy groups.

## Idea
Only each group's size modulo `batchSize` matters, and there are at most 9 remainders. Groups with remainder 0 are always happy (place them first). Two groups whose remainders add up to `batchSize` form a "closed" pair: put them back to back and the first is happy while the leftover returns to 0, so pairing `r` with `batchSize - r` greedily is safe. What remains is small: a vector of counts per remainder. Search over these count vectors with memoization; the current leftover is determined by which groups were already served, so the counts alone identify a state.

## Steps
1. Count groups by `size % batchSize`. Add `cnt[0]` to the answer and drop them.
2. For each `r < batchSize - r`, pair `min(cnt[r], cnt[b - r])` groups and add that many to the answer. If `2r == b`, pair the `r` groups with each other.
3. Memoized `dfs(counts, leftover)`: try serving one group of each remainder still available; it is happy if `leftover == 0`; recurse with the count reduced and `leftover = (leftover + r) % b`. Take the maximum.
4. Encode the count vector as one number (base 31 per remainder, since there are at most 30 groups) for the memo key.
5. Return the greedy part plus `dfs(remaining counts, 0)`.

## Complexity
- **Time:** O(S * b), where S is the number of distinct count vectors reachable after pairing (the product of `cnt[r] + 1`), small in practice because pairing leaves few remainders.
- **Space:** O(S) for the memo.

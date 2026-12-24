# 3995. Minimum Cost to Convert String III

**Difficulty:** Hard · **Tags:** Array, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-convert-string-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Turn `source` into `target` (same length) using rewrite rules. A rule replaces a window that matches its pattern (`*` matches any letter) with a fixed replacement, at a cost of its base cost plus the number of `*` in the pattern. Each position may be part of at most one rule application. Return the cheapest total cost or -1.

## Idea
Since a position is touched at most once, a rule always reads the original `source` characters and the final string at a covered position is the replacement character. So the applications are disjoint windows, each one valid on its own, and every position not covered must already match.

That is a segmentation of the string, solved with a prefix DP: `dp[i]` is the cheapest way to handle the first `i` positions.
- If `source[i] == target[i]`, position `i` can stay alone: `dp[i + 1] <= dp[i]`.
- For each rule of length `L` whose pattern matches `source[i..i+L)` and whose replacement equals `target[i..i+L)`: `dp[i + L] <= dp[i] + cost`.

With length up to 5000, 200 rules and patterns up to 20 characters, that is at most 2 * 10^7 character checks, and the check is skipped when it could not improve `dp[i + L]`.

## Steps
1. Precompute each rule's full cost: base plus the count of `*`.
2. `dp[0] = 0`, everything else infinite.
3. For each `i` with a finite `dp[i]`, apply the "leave it" transition and every rule that fits at `i`.
4. Return `dp[n]`, or -1 if it stayed infinite.

## Complexity
- **Time:** O(n * R * L), with `R` rules of length at most `L`.
- **Space:** O(n).

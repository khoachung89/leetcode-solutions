# 2977. Minimum Cost to Convert String II

**Difficulty:** Hard · **Tags:** Array, String, Dynamic Programming, Graph Theory, Trie, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-convert-string-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Like the single-letter version, but each rule replaces a whole substring with another string of the same length for a cost. Chosen operations must either cover disjoint ranges or exactly the same range. Find the cheapest way to turn `source` into `target`, or -1.

## Idea

Because operations on one range never partially overlap with other ranges, the conversion splits `source` into consecutive blocks: each block is either already equal to the target (cost 0, for single letters) or converted as a whole string through a chain of rules. Chaining rules on one range is a shortest path between strings, so:

- Give every distinct rule string an id (a trie makes the ids easy to find while scanning) and run Floyd-Warshall over those at most 200 ids.
- Then a left-to-right DP: `dp[i]` is the cheapest cost for the first `i` characters. From `i`, walk the trie with `source[i..j]` and with `target[i..j]` in parallel; whenever both walks sit on rule strings, `dp[j+1]` can be `dp[i] + dist[u][v]`. If `source[i] == target[i]`, `dp[i+1]` can also take `dp[i]`.

Walking both tries character by character avoids building or hashing substrings.

## Steps

1. Insert every `original` and `changed` string into one trie; a terminal node stores the string's id.
2. Fill the distance matrix with the rule costs and run Floyd-Warshall.
3. `dp[0] = 0`. For each reachable `i`, apply the equal-letter move, then walk the trie from `i` along both strings until either walk falls off, relaxing `dp[j+1]`.
4. Return `dp[n]`, or -1 if it is still infinite.

## Complexity

- **Time:** O(k³ + n · L), where k ≤ 200 is the number of distinct rule strings and L ≤ 1000 the longest one.
- **Space:** O(k² + total rule length + n).

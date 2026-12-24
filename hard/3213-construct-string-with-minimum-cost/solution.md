# 3213. Construct String with Minimum Cost

**Difficulty:** Hard · **Tags:** Array, String, Dynamic Programming, Suffix Array · [Problem on LeetCode](https://leetcode.com/problems/construct-string-with-minimum-cost/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Starting from an empty string, you may append any word from a list (each with a price, words may be reused) and must end with exactly `target`. Return the cheapest total price, or `-1` if `target` cannot be built.

## Idea
`dp[i]` is the cheapest way to build the first `i` characters, and `dp[i] = min(dp[i - len(w)] + cost(w))` over the words `w` that end exactly at position `i` of `target`. The hard part is finding those words fast. Checking every word at every position is too slow, but the total length of all words is bounded, so there are at most about `sqrt(2 * total)` different word lengths, and at any position at most one word of each length can end there.

An Aho-Corasick automaton lists exactly those words: feed `target` through it, and at position `i` the current state is the longest word prefix that is a suffix of `target[:i]`. Following "output links" (the nearest suffix state that is a whole word) from there visits every word ending at `i`, each once, with its depth giving its length. Duplicate words keep only their cheapest price on the node.

## Steps
1. Insert every word into a trie; on its last node keep the minimum price.
2. BFS from the root to set failure links, fill missing transitions (`goto[u][c] = goto[fail[u]][c]`), and set `out[u]` to `fail[u]` if that node ends a word, otherwise `out[fail[u]]`.
3. Walk `target`: `state = goto[state][c]`; start at `state` if it ends a word, else `out[state]`; for each node `v` on that chain, try `dp[i - depth[v]] + cost[v]`.
4. Return `dp[n]`, or `-1` if it stayed infinite.

## Complexity
- **Time:** O(26 * L + n * sqrt(L)), where L is the total length of the words and n the length of `target`.
- **Space:** O(26 * L + n).

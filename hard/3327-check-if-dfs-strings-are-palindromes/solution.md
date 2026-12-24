# 3327. Check if DFS Strings Are Palindromes

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Tree, Depth-First Search, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/check-if-dfs-strings-are-palindromes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Building a string by a post-order walk (children in increasing order, then the node's own letter), decide for every node whether the string produced from that node is a palindrome.

## Idea

A single post-order walk from the root already contains every node's string: the subtree of `v` occupies a contiguous block that ends at `v`'s own letter. So the question becomes "is this substring of one long string a palindrome?" for n substrings. Manacher's algorithm computes, for every centre, the longest palindrome around it in linear time; a substring is a palindrome exactly when the palindrome around its centre is at least as long as it.

## Steps

1. Build children lists (indices come in increasing order automatically).
2. Walk iteratively in post-order, recording the letters and each node's block `[start, end]`.
3. Run Manacher on `#c#c#...#`; `rad[i]` is the length of the longest palindrome centred at `i`.
4. Node `v` is a palindrome iff `rad[start + end + 1] >= end - start + 1`.

## Complexity

- **Time:** O(n).
- **Space:** O(n).

# 1147. Longest Chunked Palindrome Decomposition

**Difficulty:** Hard · **Tags:** Two Pointers, String, Dynamic Programming, Greedy, Rolling Hash, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/longest-chunked-palindrome-decomposition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a string into as many non-empty pieces as possible so that the sequence of pieces reads the same from both ends: the first piece equals the last, the second equals the second-to-last, and so on (a middle piece may stand alone).

## Idea

Work from the outside in. The first and last pieces must be equal, so look for a prefix that equals the suffix of the same length. Taking the **shortest** such pair is always safe. Suppose an optimal answer uses a longer pair `P ... P`. The shortest matching prefix `p` is then both a prefix and a suffix of `P` (a "border" of `P`), and the shortest border of any string is at most half its length (a longer one would overlap itself and imply a shorter one). So `P` splits as `p + middle + p`, and taking `p` first never loses pieces; it can only add them.

So: grow a length `L` from 1 while `2L` fits in the remaining middle; at the first `L` where prefix and suffix match, count 2 pieces and shrink the middle from both sides. If no `L` matches, the whole remaining middle is one last piece. An empty middle adds nothing.

Comparing substrings directly is O(n) per check, giving O(n^2) overall, fine for strings up to 1000 characters. A rolling hash would make each check O(1).

## Steps

1. Keep the remaining middle as `text[i:j]`, starting with the whole string, and a counter at 0.
2. While the middle is non-empty, try lengths `L = 1, 2, ...` with `2L <= j - i`.
3. If `text[i:i+L] == text[j-L:j]`, add 2, set `i += L`, `j -= L`, and continue.
4. If no length matches, add 1 for the middle and stop.
5. Return the counter.

## Complexity

- **Time:** O(n^2) in the worst case, from the substring comparisons.
- **Space:** O(n) for the temporary substrings (O(1) with an in-place comparison).

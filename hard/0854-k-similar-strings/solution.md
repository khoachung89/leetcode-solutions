# 854. K-Similar Strings

**Difficulty:** Hard · **Tags:** Hash Table, String, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/k-similar-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two strings are anagrams of each other (letters `a` to `f`, length at most 20). Find the smallest number of swaps of two characters in the first string that turns it into the second.

## Idea

Every swap costs 1, so the fewest swaps is a shortest path in the graph whose nodes are strings and whose edges are single swaps: a BFS. The full graph is far too big (every pair of positions gives an edge), so we prune the moves without losing optimality:

- Positions that already match can be left alone; fix the **first** wrong position `i` now. Some optimal solution has to put the right letter there eventually, and the order of the swaps does not change their number, so we can choose to fix `i` first.
- The letter for `i` must come from a position `j > i` holding `s2[i]`. Only take it from a `j` that is itself wrong (`cur[j] != s2[j]`): moving a letter that is already in place would just create a new mistake.

With these rules each BFS level branches only over the few useful `j`, and a `seen` set stops us from expanding a string twice. Duplicated letters are why a simple cycle count is not enough: the choice of which `j` to use matters, and BFS tries all of them.

## Steps

1. If the strings are equal, return 0.
2. BFS from `s1`, level by level, counting the level as the number of swaps.
3. For each string, find the first index `i` with `cur[i] != s2[i]`.
4. For each `j > i` with `cur[j] == s2[i]` and `cur[j] != s2[j]`, swap `i` and `j`; if the result is `s2`, return the level; otherwise enqueue it if unseen.

## Complexity

- **Time:** exponential in the worst case, but the pruning keeps the number of explored strings small for length 20 over 6 letters; each expansion costs O(n²) for scanning and building strings.
- **Space:** proportional to the number of strings seen.

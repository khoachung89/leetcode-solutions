# 386. Lexicographical Numbers

**Difficulty:** Medium · **Tags:** Depth-First Search, Trie · [Problem on LeetCode](https://leetcode.com/problems/lexicographical-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List the integers from 1 to `n` in dictionary order of their decimal strings (so 10 comes before 2), in O(n) time and O(1) extra space besides the output.

## Idea

Think of the numbers as nodes of a trie of digits: 1 has children 10..19, 10 has children 100..109, and so on. Dictionary order is exactly a pre-order (depth-first) walk of this trie, keeping only nodes `<= n`.

The walk needs no stack, because the next node can be computed from the current one:

- If `cur * 10 <= n`, go down to the first child: `cur * 10`.
- Otherwise move to the next sibling `cur + 1`. But if `cur` ends in 9 (no next sibling) or `cur + 1 > n` (the sibling is out of range), first climb up with `cur //= 10` until a next sibling exists.

## Steps

1. Start with `cur = 1`; repeat `n` times.
2. Append `cur`.
3. If `cur * 10 <= n`, set `cur *= 10`.
4. Else, while `cur % 10 == 9` or `cur + 1 > n`, set `cur //= 10`; then `cur += 1`.

## Complexity

- **Time:** O(n). Each climb step undoes an earlier descent, so total work is linear.
- **Space:** O(1) besides the output list.

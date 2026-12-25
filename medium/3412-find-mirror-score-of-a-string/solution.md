# 3412. Find Mirror Score of a String

**Difficulty:** Medium · **Tags:** Hash Table, String, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-mirror-score-of-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The mirror of a letter is its counterpart from the other end of the alphabet (`a` with `z`, `b` with `y`, ...). Scan the string left to right; at each index, if some earlier unmarked index holds the mirror letter, pair with the closest such index, mark both and add the distance between them to the score. Return the final score.

## Idea

For position `i` with letter `c` we need "the most recent unmarked occurrence of `mirror(c)`". The most recent element that is still available, removed once used: that is exactly a **stack**. Keep 26 stacks, one per letter, holding unmarked indexes. At `i`:

- If the stack of `mirror(c)` is non-empty, pop its top `j` (the closest one), add `i - j`; index `i` is now marked, so it is not pushed.
- Otherwise push `i` onto the stack of `c`.

Once an index is marked it never matters again, and popping removes it, so the stacks hold exactly the unmarked indexes.

## Steps

1. Create 26 empty stacks; `score = 0`.
2. For each `i`: let `m = 25 - c`. If `stacks[m]` is non-empty, `score += i - stacks[m].pop()`; else push `i` on `stacks[c]`.
3. Return `score`.

## Complexity

- **Time:** O(n), each index is pushed and popped at most once.
- **Space:** O(n) for the stacks.

The score can exceed 32 bits for long strings, so C# returns `long`.

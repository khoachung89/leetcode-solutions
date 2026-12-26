# 1963. Minimum Number of Swaps to Make the String Balanced

**Difficulty:** Medium · **Tags:** Two Pointers, String, Stack, Greedy, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An even-length string holds equally many `[` and `]`. Find the fewest swaps of two characters (any positions) that turn it into a properly nested bracket string.

## Idea

Match brackets greedily from left to right, as with a stack: every `[` waits, and every `]` closes a waiting `[` if there is one. Pairs that match are already fine and can be ignored. What remains is `m` unmatched `]` followed by `m` unmatched `[`, i.e. a string of the shape `]]]...[[[`. Swapping the first stray `]` with the last stray `[` fixes two pairs at once (it creates `[ ... ]` around the middle and leaves the inside matching), so `ceil(m / 2)` swaps suffice, and no swap can fix more than two, so it is also the minimum.

## Steps

1. Keep `open` (waiting `[`) and `unmatched` (stray `]`), both 0.
2. For each character: `[` increments `open`; `]` decrements `open` if it is positive, otherwise increments `unmatched`.
3. Return `(unmatched + 1) / 2` (integer division).

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1), two counters instead of an explicit stack.

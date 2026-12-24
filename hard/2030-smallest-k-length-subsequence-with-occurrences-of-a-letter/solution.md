# 2030. Smallest K-Length Subsequence With Occurrences of a Letter

**Difficulty:** Hard · **Tags:** String, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a subsequence of length exactly `k` that contains a given letter at least `repetition` times, and among all such choices return the lexicographically smallest one.

## Idea

Without the letter rule this is the classic "smallest subsequence of length k": keep a stack that is as increasing as possible, popping a larger top whenever a smaller character arrives and enough characters remain to still reach length `k`. The letter rule adds two guards:

- **Popping:** we may only pop a copy of `letter` if the copies already kept (minus this one) plus the copies still ahead are at least `repetition`.
- **Pushing:** a non-letter character may only be pushed if, after it, there is still room for the letters we still owe (`k - size > repetition - kept`). Letters are always pushed while the stack has room.

Both guards keep the stack feasible at all times, and the pop rule makes every position as small as possible, so the final stack is the answer.

## Steps

1. Count the copies of `letter` in `s` (`remaining`).
2. Scan `s`. For each character `c` at index `i`:
   - While the top is greater than `c`, popping still leaves enough characters to reach `k` (`size - 1 + (n - i) >= k`), and the top is not a letter we cannot afford to lose, pop it (update the kept-letter count).
   - If the stack has fewer than `k` characters, push `c` if it is the letter, or if it is not and there is spare room beyond the letters still owed.
   - If `c` is the letter, decrease `remaining`.
3. Join the stack.

## Complexity

- **Time:** O(n), every character is pushed and popped at most once.
- **Space:** O(k) for the stack.

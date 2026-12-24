# 3320. Count The Number of Winning Sequences

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-winning-sequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Alice's moves in a three-way rock-paper-scissors style game are fixed (F beats E, W beats F, E beats W). Count Bob's move sequences that never repeat a move twice in a row and score strictly more points than Alice, modulo 10^9 + 7.

## Idea

Only two things matter about Bob's past: his last move (for the no-repeat rule) and the current score difference, which lies in `[-n, n]`. So the DP state is (round, last move, difference). For the next round, the count for move `c` comes from all states whose last move differs from `c`; summing the three rows first and subtracting row `c` makes each transition O(1).

## Steps

1. Map F, W, E to 0, 1, 2; move `c` beats `(c + 2) % 3`. Bob's gain in a round is +1, 0 or -1.
2. Start: for each move `c`, one sequence with difference `score(c, s[0])`.
3. For each later round, compute `total[d]` as the sum over the three rows, then `new[c][d + score(c, s[i])] = total[d] - dp[c][d]` (mod p).
4. Return the sum of all entries with a positive difference.

## Complexity

- **Time:** O(n^2): n rounds, each over 2n + 1 differences and 3 moves.
- **Space:** O(n).

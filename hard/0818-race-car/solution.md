# 818. Race Car

**Difficulty:** Hard · **Tags:** Dynamic Programming, Heuristic Search, A* Search · [Problem on LeetCode](https://leetcode.com/problems/race-car/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A car on an infinite line starts at 0 with speed +1. Instruction `A` moves it by its speed and doubles the speed; `R` sets the speed to -1 if it was positive and to +1 otherwise, without moving. Find the length of the shortest instruction string that brings the car to a given positive target.

## Idea

`k` A's in a row from speed ±1 cover exactly `2^k - 1` in that direction. So any program is a sequence of such straight runs separated by `R`s, and only the run lengths matter.

Let `dp[t]` be the answer for distance `t` (the car starts with speed +1 toward it). Let `n` be the bit length of `t`, so `2^(n-1) - 1 < t <= 2^n - 1`. A first run that goes farther than `2^n - 1` is never useful, which leaves two shapes:

1. **Exact hit:** if `t == 2^n - 1`, the answer is `n`.
2. **Overshoot:** `n` A's reach `2^n - 1`, one `R`, then the car faces back toward the target with speed 1 and `2^n - 1 - t` still to go: `n + 1 + dp[2^n - 1 - t]`.
3. **Stop short:** `n - 1` A's reach `2^(n-1) - 1`, one `R`, `m` A's backwards (`0 <= m < n - 1`), another `R`, and the car again faces the target with speed 1, now `t - 2^(n-1) + 2^m` away: `(n - 1) + 1 + m + 1 + dp[t - 2^(n-1) + 2^m]`.

Every sub-distance is smaller than `t`, so filling `dp` from 1 upward works. (Backing up `m >= n - 1` steps would bring the car behind where it started the run and is never better.)

## Steps

1. For `t = 1 .. target`, let `n` be the bit length of `t`.
2. If `t == 2^n - 1`, set `dp[t] = n`.
3. Otherwise take the minimum of the overshoot option and every stop-short option with `m` in `0 .. n - 2`.
4. Return `dp[target]`.

## Complexity

- **Time:** O(T log T), T being the target: each distance tries O(log T) values of `m`.
- **Space:** O(T) for the table.

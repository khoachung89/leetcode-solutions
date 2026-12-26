# 2241. Design an ATM Machine

**Difficulty:** Medium · **Tags:** Array, Greedy, Design · [Problem on LeetCode](https://leetcode.com/problems/design-an-atm-machine/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a class `ATM` that stores banknotes of 20, 50, 100, 200 and 500. `deposit` adds a count for each note. `withdraw` must pay an amount the way this particular machine does: it always takes as many of the largest note as it can, then moves to the next smaller one. If that procedure does not end at exactly zero, the withdrawal is refused, `[-1]` is returned and nothing leaves the machine; otherwise the five counts used are returned.

## Idea

The withdrawal rule is a fixed greedy, so there is nothing to search: just simulate it. Going from 500 down to 20, take `min(available, remaining / note)` notes of each kind. The only subtle point is atomicity: the machine must not lose notes on a failed withdrawal, so compute the whole plan first and subtract it from the stock only when the remainder is zero.

Note that the greedy is not always the best possible way to pay (with one 50 and three 20s, 60 is refused although three 20s would do), but that is exactly how this machine is specified.

## Steps

1. Keep `count[5]`, the number of notes of each kind (64-bit in C#, since deposits can add up beyond 32 bits).
2. `deposit`: add each given count.
3. `withdraw(amount)`: for the notes from largest to smallest, `take[i] = min(count[i], amount / note[i])`, and reduce `amount`.
4. If `amount` is not 0, return `[-1]`. Otherwise subtract `take` from `count` and return `take`.

## Complexity

- **Time:** O(1) per call (five note kinds).
- **Space:** O(1).

## Tests

The tests are design cases: the sample, a withdrawal from an empty machine, the greedy refusing 60 with a 50 and three 20s while the stock stays intact for the next calls, deposits of 10^9 notes twice (totals beyond 32 bits), running out of a note kind (120 refused with four 20s left, then 80 paid with them), and a refusal on an empty machine after that.

# 464. Can I Win

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Bit Manipulation, Memoization, Game Theory, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/can-i-win/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players take turns picking distinct numbers from `1..maxChoosableInteger` and add them to a shared running total; whoever first makes the total reach `desiredTotal` wins. Decide whether the first player can force a win when both play perfectly.

## Idea

The running total is just the sum of the numbers already used, so the set of used numbers (a bitmask of at most 20 bits) describes the whole game state. A state is winning for the player to move if some unused number either reaches the target right away or leads to a state that is losing for the opponent. Memoizing the answer per mask means each of the at most `2^20` states is solved once.

Two quick checks come first: a target of 0 or less is already reached, and if even the sum of all numbers is below the target nobody can ever win, so the first player cannot.

## Steps

1. If `desiredTotal <= 0` return true; if `m(m+1)/2 < desiredTotal` return false.
2. `wins(mask, remaining)`: try every number `i` not in `mask`.
   - If `i >= remaining`, the mover wins now.
   - If `wins(mask | bit(i), remaining - i)` is false, the mover wins by picking `i`.
3. If no number works, the state is losing. Store the result in `memo[mask]`.
4. Return `wins(0, desiredTotal)`.

## Complexity

- **Time:** O(2^m · m): each mask is solved once and tries up to m numbers.
- **Space:** O(2^m) for the memo table (one byte per mask) plus O(m) recursion depth.

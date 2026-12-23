# 517. Super Washing Machines

**Difficulty:** Hard · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/super-washing-machines/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Machines in a row hold some dresses. In one move any set of machines may each pass one dress to a neighbour. Find the fewest moves that make every machine hold the same number, or -1 if that is impossible.

## Idea

If the total does not divide evenly, the answer is -1. Otherwise let `avg` be the target and `diff[i] = machines[i] - avg`.

Two lower bounds hold:

- **Boundary flow.** The running sum of `diff` up to machine `i` is exactly how many dresses must cross the boundary between `i` and `i + 1` (positive means to the right). Only one dress can cross a given boundary per move, so we need at least `|prefix|` moves.
- **Machine surplus.** A machine can send out only one dress per move (even though it has two neighbours), so a machine with surplus `diff[i] > 0` needs at least `diff[i]` moves. A deficit does not create a bound of its own: a machine can receive from both sides in the same move.

The maximum of these bounds is always reachable, so it is the answer.

## Steps

1. If `sum % n != 0`, return -1; set `avg = sum / n`.
2. Walk the machines with a running `flow += machines[i] - avg`.
3. Track `ans = max(ans, |flow|, machines[i] - avg)`.
4. Return `ans`.

## Complexity

- **Time:** O(n), one pass after the sum.
- **Space:** O(1).

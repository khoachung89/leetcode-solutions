# 3854. Minimum Operations to Make Array Parity Alternating

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each operation adds or subtracts 1 from one element. Make neighbouring elements always differ in parity using as few operations as possible, and among all arrays reachable with exactly that many operations, report the smallest possible `max - min`. Return both numbers.

## Idea

An alternating array follows one of two patterns: even at even indexes, or odd at even indexes. For a fixed pattern, an element whose parity already fits needs no operation, and one that does not fit needs at least one (a single `+1` or `-1` fixes it). So the minimum count for a pattern is its number of misfits, and the answer is the smaller of the two counts.

With exactly that many operations there is no slack: every misfit moves by exactly one step (to `x - 1` or `x + 1`) and every fitting element stays put. Only the pattern(s) achieving the minimum are allowed.

The second number is then a "smallest range covering one candidate from each element" problem: element `i` offers one value (itself) or two (`x - 1`, `x + 1`). Sort all candidate values together, tagging each with its element, and slide a window over the sorted list: grow it until every element has a candidate inside, then shrink from the left while that stays true, recording `right - left`. That is the classic sliding-window technique of LeetCode 632.

## Steps

1. Count misfits for both patterns; `ops = min` of the two.
2. For each pattern whose count equals `ops`, build the candidate list (at most `2n` values) and sort it.
3. Sliding window with a per-element counter and a `covered` count; track the narrowest window with `covered == n`.
4. Return `[ops, smallest width]` over the qualifying patterns.

Parity is read with `x & 1`, which is correct for negative numbers too. The width can approach 2·10^9, which still fits a 32-bit signed integer.

## Complexity

- **Time:** O(n log n) for sorting the candidates.
- **Space:** O(n).

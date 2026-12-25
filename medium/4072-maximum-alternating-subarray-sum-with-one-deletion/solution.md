# 4072. Maximum Alternating Subarray Sum With One Deletion

**Difficulty:** Medium · **Tags:** none listed yet · [Problem on LeetCode](https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
You may delete at most one element, then pick a non-empty subarray of what remains. Its alternating sum adds the elements at even positions (counted from the subarray's own start) and subtracts the ones at odd positions. Return the largest possible value.

## Idea
Deleting an element outside the chosen piece changes nothing, and deleting one of its ends just gives a shorter piece. The only useful deletion is strictly inside the piece, where it flips the signs of everything after it. So we are choosing a contiguous piece of the original array that may skip one interior element.

Scan left to right and keep four states for pieces that end at the current element:
- `aPlus` / `aMinus`: nothing skipped, current element counted with `+` / `-`;
- `bPlus` / `bMinus`: one element already skipped.

Transitions for value `x`:
- `aPlus = max(x, aMinus' + x)` (start a new piece, or continue one);
- `aMinus = aPlus' - x` (a `-` element always has a predecessor);
- `bPlus = max(bMinus', aMinus'') + x`, where `aMinus''` is the state two elements back: skipping the previous element links us to it;
- `bMinus = max(bPlus', aPlus'') - x`.

The answer is the best value any state reaches.

## Steps
1. Initialise all states to minus infinity.
2. For each element, compute the four new states from the previous ones and the `a` states from two steps back.
3. Track the maximum over all states.

Use 64-bit values (sums reach 10^10).

## Complexity
- **Time:** O(n).
- **Space:** O(1).

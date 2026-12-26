# 1927. Sum Game

**Difficulty:** Medium · **Tags:** Math, String, Greedy, Game Theory · [Problem on LeetCode](https://leetcode.com/problems/sum-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An even-length string holds digits and `?` marks. Alice and Bob take turns (Alice first) replacing one `?` with any digit. Bob wins if, once every `?` is filled, the digit sum of the first half equals that of the second half; otherwise Alice wins. Decide whether Alice wins with both playing optimally.

## Idea

Let `diff` be the left digit sum minus the right digit sum of the known digits, and `qL`, `qR` the number of `?` in each half.

- If the total number of `?` is odd, Alice makes the last move. Whatever the board looks like before it, she can choose a digit for the last `?` that makes the sums unequal (two different digits give two different totals, at most one of them balances). So Alice wins.
- With an even total, pair up the `?` marks. A `?` in the left half paired with one in the right half is neutral: whenever Alice writes `d` in one, Bob writes the same `d` in the other. The remaining `|qR - qL|` marks all sit on one side and come in pairs; for each such pair Bob answers Alice's `d` with `9 - d`, so every pair adds exactly 9 to that side. Bob can force the final gap to `diff - 9 * (qR - qL) / 2`, and he wins exactly when that is 0.
- If it is not 0, Alice can push the gap away: she keeps writing 9 on the side that is short (or 0 on the side that is long) and Bob cannot catch up. So Bob wins if and only if `2 * diff == 9 * (qR - qL)`.

## Steps

1. Scan the string, accumulating `diff`, `qL` and `qR`.
2. If `qL + qR` is odd, return true.
3. Return `2 * diff != 9 * (qR - qL)`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

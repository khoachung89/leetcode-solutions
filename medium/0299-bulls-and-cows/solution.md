# 299. Bulls and Cows

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/bulls-and-cows/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Compare a secret digit string with a guess of the same length and report `xAyB`: `x` counts positions where the digits match exactly ("bulls"), and `y` counts digits that appear in both strings but at other positions ("cows"), each digit occurrence used at most once.

## Idea

Bulls are a simple position-by-position comparison. For cows, only the non-bull positions matter, and for each digit `d` the cows contributed are `min(unmatched d in secret, unmatched d in guess)`.

That can be done with two counting arrays, but a single signed balance per digit gives it in one pass: `balance[d]` is positive when the secret has spare `d`'s waiting for a partner, negative when the guess does. At a non-bull position with secret digit `a` and guess digit `b`:

- if `balance[a] < 0`, an earlier guess digit `a` is waiting, so this is a cow;
- if `balance[b] > 0`, an earlier secret digit `b` is waiting, so this is a cow;
- then `balance[a]++` and `balance[b]--`.

## Steps

1. Set `bulls = cows = 0` and `balance = [0] * 10`.
2. For each position: if the digits are equal, `bulls++`; otherwise apply the two checks above and update the balance.
3. Return `f"{bulls}A{cows}B"`.

## Complexity

- **Time:** O(n).
- **Space:** O(1), ten counters.

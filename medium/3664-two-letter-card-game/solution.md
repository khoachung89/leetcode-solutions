# 3664. Two-Letter Card Game

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/two-letter-card-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each card has two letters. A move removes two cards that both contain the letter `x` and differ in exactly one position, scoring one point. Return the most points possible.

## Idea

Only cards containing `x` matter. They come in three kinds: `xx`, `x?` (x first, another letter second) and `?x`. Check which pairs are compatible:

- `xa` and `xb` are compatible iff `a != b`; same for `ax` and `bx`.
- `xa` and `bx` are never compatible (they differ in both positions).
- `xx` is compatible with every `x?` and `?x` card, but not with another `xx`.

So the `x?` cards form one group and the `?x` cards another, with no edges between groups, and each `xx` card ("wildcard") joins one of them. Inside a group, cards are compatible exactly when their classes differ (the other letter, or "wildcard"). The largest matching in such a complete multipartite graph with `t` cards whose biggest class has `m` cards is `min(floor(t / 2), t - m)`.

Try every split of the `c` wildcards (`w` to the first group, `c - w` to the second) and keep the best total.

## Steps

1. Count `xx` cards (`c`), the `x?` cards per letter and the `?x` cards per letter.
2. For each group get its size `s` and largest class `m`.
3. For `w = 0..c`: total = `f(s1, m1, w) + f(s2, m2, c - w)` with `f(s, m, w) = min((s + w) / 2, s + w - max(m, w))`.
4. Return the best total.

## Complexity

- **Time:** O(n + c).
- **Space:** O(1) (26 counters per group).

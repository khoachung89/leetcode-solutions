# 3441. Minimum Cost Good Caption

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-good-caption/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each operation moves one letter of the caption one step up or down the alphabet. Make every maximal block of equal letters at least three long, using the fewest operations; among the cheapest results return the lexicographically smallest, or `""` if the caption is shorter than 3.

## Idea

Changing letter `x` to `c` costs `|x - c|`. A good string is a sequence of runs, each of length >= 3, consecutive runs using different letters. Let `f[i][c]` be the minimum cost to make the suffix starting at `i` good when a run of letter `c` starts at `i`. Either that run is exactly three long (`i..i+2`) and the next run starts at `i + 3` with another letter, or it is longer, which is the same as paying for position `i` and having a run of `c` start at `i + 1`:

`f[i][c] = min(|s[i]-c| + f[i+1][c],  cost of c on i..i+2 + min over c' != c of f[i+3][c'])`

(the second part is 0 when `i + 3 == n`). Keeping the best and second-best value of each row makes the `c' != c` minimum O(1).

For the smallest string, rebuild from the left. Start with the smallest letter that achieves the optimum. At a run start `(i, c)` both choices begin with `c c c`; extending puts `c` at position `i + 3`, closing puts the next run's letter `c'` there (the smallest optimal one). These differ, so pick closing exactly when `c' < c` (or when extending is not optimal).

## Steps

1. If `n < 3`, return `""`.
2. Fill `f` from `i = n - 3` down to 0 with the recurrence, tracking the two smallest values per row.
3. Choose the smallest optimal starting letter.
4. Walk forward: at each run start, decide between extending (append one `c`) and closing (append `ccc`, switch to `c'`) by optimality and the comparison of `c` and `c'`.

## Complexity

- **Time:** O(26 n).
- **Space:** O(26 n) for the table.

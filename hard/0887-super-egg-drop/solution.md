# 887. Super Egg Drop

**Difficulty:** Hard · **Tags:** Math, Binary Search, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/super-egg-drop/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

With `k` identical eggs and a building of `n` floors, there is an unknown highest floor from which an egg survives a drop. Return the fewest drops that guarantee finding it in the worst case.

## Idea

The direct DP "minimum drops for (eggs, floors)" needs a minimum over every floor to drop from, which is slow. Flip the question: with `m` drops and `j` eggs, how many floors can we always resolve? Call it `f(m, j)`. Make the first drop from some floor. If the egg breaks we have `m - 1` drops and `j - 1` eggs for the floors below; if it survives we have `m - 1` drops and `j` eggs for the floors above. So

`f(m, j) = f(m - 1, j - 1) + f(m - 1, j) + 1`

(the `+ 1` is the floor we dropped from). The answer is the smallest `m` with `f(m, k) >= n`. This grows fast: even with one egg it is `m`, and with more eggs it grows like a binomial sum, so `m` stays at most `n`.

## Steps

1. Keep `cover[j]` for `j = 0..k`, all zero (zero moves cover nothing).
2. While `cover[k] < n`: add one move and update `cover[j] = cover[j - 1] + cover[j] + 1` for `j` from `k` down to `1` (going down keeps `cover[j - 1]` at the previous move's value).
3. Return the number of moves.

## Complexity

- **Time:** O(k * m), where m is the answer (at most n, and about log n when k is large).
- **Space:** O(k).

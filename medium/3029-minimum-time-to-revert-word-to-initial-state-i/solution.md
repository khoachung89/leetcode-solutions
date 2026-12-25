# 3029. Minimum Time to Revert Word to Initial State I

**Difficulty:** Medium · **Tags:** String, Rolling Hash, String Matching, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every second, the first `k` letters of a word are removed and any `k` letters of our choice are appended at the end. Find the smallest positive number of seconds after which the word can be exactly the original again.

## Idea

After `t` seconds, the first `t * k` original letters are gone and the rest, `word[t*k:]`, has slid to the front; everything behind it was chosen freely. So the word can be restored at time `t` exactly when:

- `t * k >= n` (no original letter is left, and we wrote the whole word ourselves), or
- `word[t*k:]` is a prefix of `word` (then we just append the missing tail).

Try `t = 1, 2, ...` and stop at the first one that works. With `n <= 50` the direct prefix comparison is plenty; the larger version of the problem replaces it with the Z-function.

## Steps

1. `t = 1`.
2. While `t * k < n` and `word` does not start with `word[t*k:]`, increment `t`.
3. Return `t`.

## Complexity

- **Time:** O(n^2 / k) comparisons in the worst case.
- **Space:** O(n) for the suffix copy.

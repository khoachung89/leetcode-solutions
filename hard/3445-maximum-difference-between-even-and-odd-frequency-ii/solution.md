# 3445. Maximum Difference Between Even and Odd Frequency II

**Difficulty:** Hard · **Tags:** String, Sliding Window, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string uses digits 0-4. Over all substrings of length at least `k`, choose a character `a` with an odd count and a character `b` with a positive even count inside it, and maximise `count(a) - count(b)`.

## Idea

Only five symbols exist, so fix the ordered pair `(a, b)` (20 pairs). With prefix counts `A[i]`, `B[i]`, a substring `(l, r]` scores `(A[r] - B[r]) - (A[l] - B[l])`, and it is valid when:

- `r - l >= k`,
- `A[r] - A[l]` is odd, i.e. the parities of `A[l]` and `A[r]` differ,
- `B[r] - B[l]` is even and positive, i.e. same parity and `B[l] < B[r]`.

For a fixed `r`, the usable `l` form a prefix of positions (both the length bound and `B[l] <= B[r] - 2` only get easier as `r` grows), so a left pointer only moves forward. Every time it passes a position we store `A[l] - B[l]` in the bucket for its parity pair `(A[l] mod 2, B[l] mod 2)`, keeping the minimum. At `r` the answer candidate is `A[r] - B[r]` minus the bucket with the opposite `a` parity and the same `b` parity.

## Steps

1. For each ordered pair `(a, b)` with `a != b`:
2. Move `right` across the string, updating counts.
3. While `right - left >= k` and `b` occurs at least twice in the window, record the left prefix in its parity bucket and advance `left`.
4. Use bucket `[1 - A%2][B%2]` to update the answer.

## Complexity

- **Time:** O(20 n).
- **Space:** O(1) apart from the input.

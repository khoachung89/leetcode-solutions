# 2478. Number of Beautiful Partitions

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-beautiful-partitions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the ways to cut a digit string into exactly `k` pieces, each at least `minLength` long, so that every piece begins with a prime digit (2, 3, 5, 7) and ends with a non-prime digit. Return the count modulo 10^9 + 7.

## Idea
The piece rules turn into a rule about cut positions: a cut between index `i - 1` and `i` is legal only when `s[i - 1]` is non-prime and `s[i]` is prime. The whole string must also start with a prime and end with a non-prime, otherwise the answer is 0.

Let `dp[j][i]` be the number of ways to split the prefix of length `i` into `j` pieces, where `i` is a legal boundary (0, `n`, or a legal cut). Then `dp[j][i]` is the sum of `dp[j - 1][p]` over all `p <= i - minLength`. As `i` grows, the allowed `p` only grows, so one running sum per layer replaces the inner loop, giving O(k * n).

## Steps
1. If `s[0]` is not prime or `s[n - 1]` is prime, return 0.
2. Start with `prev[0] = 1`, all else 0.
3. Repeat `k` times: sweep `i` from `minLength` to `n`, add `prev[i - minLength]` to a running sum `acc`, and if `i == n` or a legal cut sits at `i`, set `cur[i] = acc`. Then `prev = cur`.
4. Return `prev[n]`.

Non-boundary positions keep the value 0, so adding them to `acc` changes nothing.

## Complexity
- **Time:** O(k * n).
- **Space:** O(n) for two layers.

# 3881. Direction Assignments with Exactly K Visible People

**Difficulty:** Medium · **Tags:** Math, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/direction-assignments-with-exactly-k-visible-people/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
`n` people in a row each face left or right. The person at index `pos` sees someone on their left only if that person faces left, and someone on their right only if that person faces right. Count the direction assignments (all `n` people included) in which the person at `pos` sees exactly `k` people, modulo 10^9 + 7.

## Idea
The two sides look different but behave the same: every person other than `pos` has **exactly one** of their two directions that makes them visible. So an assignment of the other `n - 1` people is the same thing as choosing which of them are visible, and seeing exactly `k` people means choosing a set of `k` out of `n - 1`: `C(n - 1, k)` ways. The position `pos` itself does not matter at all. The person at `pos` may face either way without changing anything, which doubles the count.

Answer: `2 * C(n - 1, k) mod p`, with the binomial computed as a product of `k` factors over `k!`, using Fermat's little theorem for the modular inverse.

## Steps
1. `num = (n-1-k+1) * ... * (n-1)` and `den = k!`, both modulo `p`.
2. Return `2 * num * den^(p-2) mod p`.

## Complexity
- **Time:** O(k + log p).
- **Space:** O(1).

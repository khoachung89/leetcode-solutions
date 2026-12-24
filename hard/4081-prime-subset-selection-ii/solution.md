# 4081. Prime Subset Selection II

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/prime-subset-selection-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
From the distinct primes up to `n`, pick a non-empty set with the largest sum not above `s`; break ties by fewer primes, then by the lexicographically smallest increasing list. Return that list, or an empty list if no prime fits.

## Idea
This is a 0/1 subset-sum with a secondary objective. Build the DP over **suffixes** of the prime list: `f[i][t]` = fewest primes from `primes[i..]` that sum exactly to `t`. The best sum is the largest `t ≤ s` (t > 0) with a finite `f[0][t]`, and the count is `f[0][t]`. Suffix tables make the lexicographic rebuild greedy: walk forward and take the smallest prime `primes[i]` for which the remaining sum can still be finished optimally from the primes after it, i.e. `f[i+1][rem - primes[i]] == need - 1`. Choosing the smallest feasible element at every position gives the lexicographically smallest list of fixed length.

## Steps
1. List the primes up to `n` (at most 168 for `n ≤ 1000`).
2. Fill `f[i][t]` from the last prime backwards: skip `primes[i]` or take it.
3. Find the largest reachable sum `T ≤ s`; if none, return `[]`.
4. Rebuild with `need = f[0][T]`, `rem = T`, scanning `i` upward and taking the first prime that keeps an optimal finish possible.

## Complexity
- **Time:** O(π(n) · s).
- **Space:** O(π(n) · s).

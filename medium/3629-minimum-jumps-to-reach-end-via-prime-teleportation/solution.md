# 3629. Minimum Jumps to Reach End via Prime Teleportation

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Breadth-First Search, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/minimum-jumps-to-reach-end-via-prime-teleportation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From index `i` you may step to `i - 1` or `i + 1`, or, if `nums[i]` is a prime `p`, jump to any index whose value is divisible by `p`. Find the fewest moves from index 0 to the last index.

## Idea

All moves cost one, so this is BFS. The problem is the teleport edges: a prime like 2 may connect to tens of thousands of indexes, and scanning them every time a 2 is dequeued would be quadratic. But once the first index holding prime `p` is dequeued, every index divisible by `p` gets its final distance right then; later holders of `p` can add nothing. So build, for every prime, the list of indexes whose value it divides (factor each value with a smallest-prime-factor sieve), and delete the list after its first use. Each list is scanned once.

## Steps

1. Sieve smallest prime factors up to `max(nums)`.
2. For each index, add it to the list of every distinct prime factor of its value.
3. BFS from index 0. Neighbours are `i - 1`, `i + 1`, and, if `nums[i]` is prime and its list still exists, every index in that list (then delete the list).
4. Return the distance of the last index (stop as soon as it is reached).

## Complexity

- **Time:** O(M log log M + n log M), where M is the largest value: sieve plus factorisation; BFS touches each list once.
- **Space:** O(M + n log M).

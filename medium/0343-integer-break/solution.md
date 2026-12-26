# 343. Integer Break

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/integer-break/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write `n` as a sum of at least two positive integers so that the product of those parts is as large as possible, and return that product.

## Idea

A DP works directly: `best[i] = max over j of max(j, best[j]) * max(i - j, best[i - j])`, O(n²). Looking at which splits the DP picks reveals a simple rule:

- A part `p >= 5` should always be split further: `3 * (p - 3) > p` when `p >= 5`, and `2 * 2 = 4` ties with 4.
- So every part is 2 or 3 (a part 1 only wastes sum).
- Three 2s (product 8) lose to two 3s (product 9), so use at most two 2s.

Hence: take 3s while more than 4 remains, then multiply by the remainder (2, 3 or 4, where 4 stands for 2 + 2). The cases `n = 2` and `n = 3` are special because they must still be cut into two parts: the answers are 1 and 2.

## Steps

1. If `n <= 3`, return `n - 1`.
2. Set `product = 1`. While `n > 4`, multiply `product` by 3 and subtract 3 from `n`.
3. Return `product * n`.

## Complexity

- **Time:** O(n) (O(n / 3) loop steps; a power function makes it O(log n)).
- **Space:** O(1).

For `n = 58` the answer, `3^18 * 4 = 1549681956`, still fits in a 32-bit int.

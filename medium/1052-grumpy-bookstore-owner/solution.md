# 1052. Grumpy Bookstore Owner

**Difficulty:** Medium · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/grumpy-bookstore-owner/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each minute some customers visit a shop. Customers who come while the owner is grumpy leave unhappy. The owner can stay calm for one stretch of `minutes` consecutive minutes; choose that stretch to maximise the number of happy customers.

## Idea

Split the answer into two parts:

- **base**: customers who are happy anyway (the owner is not grumpy at their minute). The calm stretch cannot change them.
- **gain**: customers in grumpy minutes that the calm stretch covers.

Only the gain depends on where the stretch goes, and it is a sum over a window of fixed length. A sliding window computes it for every position in one pass: add the minute entering on the right, subtract the minute leaving on the left, both only if they are grumpy minutes.

## Steps

1. Walk `i` from left to right.
2. If minute `i` is grumpy, add `customers[i]` to `extra`; otherwise add it to `base`.
3. If `i >= minutes` and minute `i - minutes` was grumpy, subtract its customers from `extra`.
4. Track the largest `extra` seen.
5. Return `base + bestExtra`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).

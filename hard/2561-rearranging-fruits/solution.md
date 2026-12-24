# 2561. Rearranging Fruits

**Difficulty:** Hard · **Tags:** Array, Hash Table, Greedy, Sort · [Problem on LeetCode](https://leetcode.com/problems/rearranging-fruits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two baskets hold the same number of fruits, each with a cost. A swap exchanges one fruit from each basket and costs the cheaper of the two. Find the least total cost to make the two baskets equal as multisets, or `-1` if that is impossible.

## Idea

First decide **what** must move. For every value, the two baskets together must hold an even number of copies, otherwise the answer is `-1`. If basket 1 has `d` more copies than basket 2, exactly `d / 2` of them have to cross over; same the other way. Collect all these surplus fruits from both sides into one list `moves`; its length is even and half of it comes from each basket.

Then decide **how cheaply** to move them. Sort `moves`. Each direct swap exchanges one surplus fruit from each side and costs the smaller one, so the best plan pairs the smallest half with the largest half: the smallest `len/2` values are each paid once.

There is a second option for every swap: use the globally cheapest fruit `m` (in either basket) as a go-between. Swapping a surplus fruit with `m` and then `m` back with the partner costs `2m` and leaves `m` where it was. So each of the paid values costs `min(x, 2m)`.

## Steps

1. Count `diff[v] = count1[v] - count2[v]`. If any `diff[v]` is odd, return `-1`.
2. Add `|diff[v]| / 2` copies of `v` to `moves`; sort it.
3. Let `m` be the smallest fruit in both baskets.
4. Return the sum of `min(moves[i], 2m)` over the first half of `moves` (as a 64-bit number).

## Complexity

- **Time:** O(n log n) for sorting the surplus list.
- **Space:** O(n) for the counts and the list.

# 860. Lemonade Change

**Difficulty:** Easy · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/lemonade-change/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Customers queue up to buy a 5-dollar drink, each paying with a 5, 10 or 20 bill. We start with no money. Decide whether we can give every customer the right change, in order, using only bills received so far.

## Idea

Only 5s and 10s can ever be given back (a 20 is larger than any change), so we just count those two.

- A 5 needs no change.
- A 10 needs one 5.
- A 20 needs 15: either a 10 plus a 5, or three 5s. A 5 can pay for both a 10-customer and a 20-customer, while a 10 helps only 20-customers. So whenever possible, spend the 10 first and save the 5s. This greedy choice never hurts: it leaves us with a collection that can do everything the other choice could.

## Steps

1. Keep counters `fives` and `tens`.
2. For a 5: `fives++`.
3. For a 10: need a 5 (else fail); `fives--`, `tens++`.
4. For a 20: prefer `tens--, fives--`; else three 5s; else fail.
5. Return true if every customer was served.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

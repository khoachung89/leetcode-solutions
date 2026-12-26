# 1386. Cinema Seat Allocation

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/cinema-seat-allocation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A cinema has `n` rows of ten seats with aisles after seats 3 and 7. Given the reserved seats, find how many groups of four can sit together in one row, where a group may only be split by an aisle in the middle (two and two).

## Idea

In any row a group can use only three blocks: seats 2-5, 4-7 or 6-9. At most two groups fit in a row (2-5 and 6-9 together). So for each row:

- 2-5 and 6-9 both free: 2 groups;
- otherwise any one of the three blocks free: 1 group;
- else 0.

`n` can be 10^9, but only rows with a reservation need checking: every other row holds 2 groups. Store each touched row as a bitmask of its reserved seats; a block is free when the mask has none of its bits.

## Steps

1. For each reservation, OR the seat's bit into its row's mask (seats 1 and 10 add no bit but still mark the row as touched).
2. Start with `2 × (n - touched rows)`.
3. For each touched row add 2, 1 or 0 using the three block masks.

## Complexity

- **Time:** O(r), where `r` is the number of reservations.
- **Space:** O(r) for the row map.

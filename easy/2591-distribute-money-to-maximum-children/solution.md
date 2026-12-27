# 2591. Distribute Money to Maximum Children

**Difficulty:** Easy · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/distribute-money-to-maximum-children/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Hand out all the money to the children so that everyone gets at least one dollar and nobody gets exactly four. Return the largest number of children who can receive exactly eight dollars, or -1 if no valid split exists.

## Idea

If there is less money than children, nobody can get a dollar each: -1. Otherwise give everyone one dollar first; turning a child into an "eight" then costs 7 more. Make as many eights as possible, `min(rest / 7, children)`. Two leftovers can break this:
- every child is already an eight but money remains: some child must take it, so one eight is lost;
- exactly one child is not an eight and the leftover is 3, so that child would hold 4: one eight must give up money (or take the 3), losing one eight.
In every other case the leftover goes to a non-eight child without harm.

## Steps

1. If `money < children`, return -1.
2. `money -= children`, `count = min(money / 7, children)`, `money -= 7 * count`.
3. If `count == children` and `money > 0`, decrement `count`.
4. Else if `count == children - 1` and `money == 3`, decrement `count`.
5. Return `count`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).

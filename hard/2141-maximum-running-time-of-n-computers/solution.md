# 2141. Maximum Running Time of N Computers

**Difficulty:** Hard · **Tags:** Array, Binary Search, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-running-time-of-n-computers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Several batteries of different capacities must keep `n` computers running together; batteries can be swapped between computers at any whole minute, but each battery runs at most one computer at a time. Find the longest time all `n` can run at once.

## Idea

If every battery is small, the batteries can be pooled: the answer is just `total / n`, because with free swapping no minute is wasted. A battery is "too big" only when it holds more than the fair share `total / n`: it can never be used for more than the full running time anyway, so the best use is to dedicate it to one computer. Removing that battery and that computer leaves a smaller problem of the same shape. Repeat with the largest battery until it fits within the fair share; then pooling works and the answer is `total / n`.

(An equivalent approach binary searches the time `T` and checks `sum(min(b, T)) >= n * T`.)

## Steps

1. Sort the batteries and compute their total.
2. While the largest battery exceeds `total / n` (integer division), remove it from the total and decrease `n`.
3. Return `total / n`.

The total reaches about 10^14, so C# uses `long`; JavaScript numbers hold it exactly.

## Complexity

- **Time:** O(m log m) for the sort, where m is the number of batteries.
- **Space:** O(m) for the sorted copy.

# 1792. Maximum Average Pass Ratio

**Difficulty:** Medium · **Tags:** Array, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-average-pass-ratio/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each class has some passing students out of a total. A number of extra students, all certain to pass, must be placed into classes. Place them to make the average of the classes' pass ratios as large as possible, and return that average.

## Idea

Adding one sure-pass student to a class with `p` passes out of `t` raises its ratio by

`gain(p, t) = (p + 1) / (t + 1) - p / t = (t - p) / (t * (t + 1))`.

This gain shrinks every time the same class gets another student (diminishing returns), and the classes do not affect each other. With independent, concave gains, the greedy choice is optimal: give each student to the class whose next gain is largest right now. A max-heap keyed by the gain finds that class in O(log n).

## Steps

1. Push every class into a max-heap keyed by `gain(p, t)`.
2. Repeat `extraStudents` times: pop the top class, set `p += 1`, `t += 1`, push it back with its new gain.
3. Sum `p / t` over the heap and divide by the number of classes.

## Complexity

- **Time:** O((n + extra) log n), one heap operation per student plus building the heap.
- **Space:** O(n) for the heap.

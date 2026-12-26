# 457. Circular Array Loop

**Difficulty:** Medium · **Tags:** Array, Hash Table, Two Pointers, Floyd's Cycle Finding Algorithm · [Problem on LeetCode](https://leetcode.com/problems/circular-array-loop/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each slot of a circular array holds a non-zero jump: positive moves forward, negative moves backward, wrapping around the ends. Decide whether following the jumps can go around a cycle of more than one slot in which every jump points the same way.

## Idea

Every slot has exactly one successor, so from any start the walk eventually enters a cycle. That makes it a linked-list cycle question, and **Floyd's tortoise and hare** finds a cycle with O(1) memory. Two extra rules come from the problem:

- **one direction:** as soon as the walk would step onto a slot whose sign differs from the start, this start cannot lead into a valid cycle along this path, so stop;
- **length > 1:** if the meeting point jumps to itself, the cycle is a self-loop, which does not count.

To stay linear overall, remember failures: after a start fails, every slot on its same-direction path leads into the same dead end, so set those slots to 0. Later walks treat 0 as a wall and skip zeroed starts. Each slot is zeroed at most once, so all the walks together cost O(n).

The next index is `(i + nums[i]) mod n`; in JavaScript, TypeScript and C# `%` can be negative, so add `n` and take the remainder again.

## Steps

1. For each `start` with `nums[start] != 0`, note its direction.
2. Run slow (one step) and fast (two steps) while `fast` and the slot after it are non-zero and in the same direction.
3. If they meet: return true unless the meeting slot points to itself (then stop this start).
4. After a failed start, walk from `start` while slots are non-zero and in the same direction, setting each to 0.
5. Return false if no start succeeds.

## Complexity

- **Time:** O(n), since every slot is cleared at most once and each walk only covers slots that get cleared or a found cycle.
- **Space:** O(1) (the input array is reused as the visited marker).

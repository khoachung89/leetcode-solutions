# 1024. Video Stitching

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/video-stitching/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given clips as `[start, end]` intervals of a sporting event, pick as few clips as possible so that together they cover the whole range from 0 to `time` (clips may be trimmed and may overlap). Return that count, or -1 if the range cannot be covered.

## Idea

Suppose the clips chosen so far cover `[0, covered]`. The next clip has to start at or before `covered` (otherwise a gap opens), and among those, the one that ends furthest is never a worse choice: any plan using another one can swap it in. This is exactly Jump Game II: from second `s` we can "jump" to `reach[s]`, the furthest end of a clip starting at `s`. Sweep `t` from 0, track the best reach seen so far, and take a new clip each time `t` hits the edge of what is covered.

## Steps

1. Build `reach[s]` = largest end among clips that start at `s` (ignore starts at or after `time`).
2. Keep `covered = 0`, `best = 0`, `count = 0`.
3. For `t` from 0 to `time - 1`: set `best = max(best, reach[t])`. If `t == covered`:
   - if `best <= t`, no clip passes `t`: return -1;
   - else take a clip: `count += 1`, `covered = best`; stop once `covered >= time`.
4. Return `count`.

## Complexity

- **Time:** O(n + time) for `n` clips.
- **Space:** O(time) for `reach`.

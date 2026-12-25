# 3408. Design Task Manager

**Difficulty:** Medium · **Tags:** Hash Table, Design, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/design-task-manager/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Keep a set of tasks, each with an owner (user id), a task id and a priority. Support adding a task, changing a task's priority, removing a task, and running the top task: the one with the highest priority (ties go to the higher task id), which is removed and whose owner is returned (or -1 when nothing is left).

## Idea

The "take the maximum" operation calls for a max-heap. Edits and removals are the awkward part, since a binary heap cannot find and delete an arbitrary entry cheaply. Use **lazy deletion**: a hash map `info` holds the live state `taskId -> (userId, priority)`, and the heap may hold outdated entries.

- `add` writes the map and pushes `(priority, taskId, userId)`.
- `edit` just pushes a fresh entry with the new priority; the old entry no longer agrees with the map.
- `rmv` deletes from the map only.
- `execTopTask` pops until the popped entry agrees with the map (same task still present with the same owner and priority), deletes that task and returns its owner.

Every pushed entry is popped at most once, so the lazy pops are paid for by the pushes.

## Steps

1. Constructor: call `add` for each initial task.
2. `add`, `edit`, `rmv` as above.
3. `execTopTask`: pop while the heap is non-empty; return the owner of the first valid entry after removing it from the map; otherwise return -1.

## Complexity

- **Time:** O(log N) amortised per operation, where N is the number of entries ever pushed.
- **Space:** O(N) for the heap and the map.

JavaScript and TypeScript have no built-in heap, so a small binary heap is included. C# uses `PriorityQueue` with the key `(-priority, -taskId)`.

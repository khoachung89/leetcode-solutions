# 1282. Group the People Given the Group Size They Belong To

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy · [Problem on LeetCode](https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each person `i` knows the size of the group they must be in. Split everyone into groups so that every group's size matches what each of its members expects. Any valid split is accepted, and one always exists.

## Idea

People with different expected sizes can never share a group, and people with the same expected size `k` are interchangeable. So keep one "open" group per size, add each person to the open group for their size, and close that group (move it to the answer) the moment it holds `k` people. Since a valid answer exists, the count of people expecting size `k` is a multiple of `k`, so no open group is left half-filled at the end.

## Steps

1. Keep a map from size to the currently open group.
2. For each person `p` with size `k`, append `p` to the open group for `k`.
3. If it now has `k` members, append it to the answer and start a new empty group for `k`.
4. Return the answer.

## Complexity

- **Time:** O(n), constant work per person.
- **Space:** O(n) for the groups.

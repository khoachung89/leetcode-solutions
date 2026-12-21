from collections import deque
from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        n = len(nums)
        if n == 1:
            return 0
        # both operations keep the cyclic order (or its mirror), so only
        # rotations of 0..n-1, increasing or decreasing, can ever be sorted
        if all(nums[(i + 1) % n] == (nums[i] + 1) % n for i in range(n)):
            start = (0, nums[0])  # direction 0: nums[i] = (s + i) mod n
        elif all(nums[(i + 1) % n] == (nums[i] - 1) % n for i in range(n)):
            start = (1, nums[0])  # direction 1: nums[i] = (s - i) mod n
        else:
            return -1
        # BFS over the 2n states (direction, first element)
        dist = {start: 0}
        q = deque([start])
        while q:
            state = q.popleft()
            d, s = state
            if s == 0 and (d == 0 or n == 2):  # for n = 2 both directions read [0, 1]
                return dist[state]
            if d == 0:
                nxt = ((0, (s + 1) % n), (1, (s - 1) % n))  # rotate left, reverse
            else:
                nxt = ((1, (s - 1) % n), (0, (s + 1) % n))
            for st in nxt:
                if st not in dist:
                    dist[st] = dist[state] + 1
                    q.append(st)
        return -1

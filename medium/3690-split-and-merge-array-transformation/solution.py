from collections import deque
from typing import List


class Solution:
    def minSplitMerge(self, nums1: List[int], nums2: List[int]) -> int:
        start, goal = tuple(nums1), tuple(nums2)
        if start == goal:
            return 0
        n = len(start)
        dist = {start: 0}
        queue = deque([start])
        while queue:
            cur = queue.popleft()
            d = dist[cur]
            for left in range(n):
                for right in range(left, n):
                    block = cur[left:right + 1]
                    rest = cur[:left] + cur[right + 1:]
                    for pos in range(len(rest) + 1):
                        nxt = rest[:pos] + block + rest[pos:]
                        if nxt in dist:
                            continue
                        if nxt == goal:
                            return d + 1
                        dist[nxt] = d + 1
                        queue.append(nxt)
        return -1

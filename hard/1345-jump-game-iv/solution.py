from collections import defaultdict, deque
from typing import List


class Solution:
    def minJumps(self, arr: List[int]) -> int:
        n = len(arr)
        if n == 1:
            return 0
        same = defaultdict(list)  # value -> every index holding it
        for i, v in enumerate(arr):
            same[v].append(i)
        dist = [-1] * n
        dist[0] = 0
        queue = deque([0])
        while queue:
            i = queue.popleft()
            nxt = same.pop(arr[i], [])  # use each value group once, then forget it
            nxt.append(i - 1)
            nxt.append(i + 1)
            for j in nxt:
                if 0 <= j < n and dist[j] == -1:
                    dist[j] = dist[i] + 1
                    if j == n - 1:
                        return dist[j]
                    queue.append(j)
        return dist[n - 1]
